import { Outlet } from "@tanstack/react-router"
import type { IFuseOptions } from "fuse.js"
import { Plus } from "lucide-react"
import { type ReactNode, useState } from "react"
import { useFuse } from "#/hooks/useFuse"
import { SearchBar } from "../logi/SearchBar"
import { Button } from "../ui/button"
import { Card } from "../ui/card"
import { Spinner } from "../ui/spinner"
import { getErrorMessage } from "./errors"
import { PageHeader } from "./PageHeader"

interface AdminListLayoutProps<T> {
	title: string
	description: string
	createLabel?: string
	searchPlaceholder: string
	emptyMessage: string
	items: T[]
	isLoading: boolean
	error: unknown
	fuseOptions: IFuseOptions<T>
	onCreate?(): void
	// Rendered between the header and the search bar, e.g. tabs.
	toolbar?: ReactNode
	renderTable(filteredItems: T[]): ReactNode
}

export function AdminListLayout<T>({
	title,
	description,
	createLabel,
	searchPlaceholder,
	emptyMessage,
	items,
	isLoading,
	error,
	fuseOptions,
	onCreate,
	toolbar,
	renderTable,
}: AdminListLayoutProps<T>) {
	const [query, setQuery] = useState("")
	const filteredItems = useFuse(items, query, fuseOptions)

	function renderContent() {
		if (isLoading) {
			return (
				<div className="flex justify-center p-12">
					<Spinner className="size-6" />
				</div>
			)
		}
		if (error) {
			return (
				<p className="p-8 text-center text-destructive-strong">
					{getErrorMessage(error)}
				</p>
			)
		}
		if (items.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">{emptyMessage}</p>
			)
		}
		if (filteredItems.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					לא נמצאו תוצאות עבור "{query}"
				</p>
			)
		}
		return renderTable(filteredItems)
	}

	return (
		<>
			<PageHeader
				title={title}
				description={description}
				actions={
					onCreate && (
						<Button onClick={onCreate}>
							<Plus />
							{createLabel}
						</Button>
					)
				}
			/>

			{toolbar}

			<SearchBar
				className="mb-4 h-10 max-w-sm shrink-0 rounded-md"
				value={query}
				placeholder={searchPlaceholder}
				onChange={setQuery}
			/>

			<Card className="min-h-0">{renderContent()}</Card>

			<Outlet />
		</>
	)
}
