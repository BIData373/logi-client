import { Outlet } from "@tanstack/react-router"
import type { IFuseOptions } from "fuse.js"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useGetAllCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { useCategoryActions } from "#/hooks/useCategoryActions"
import { useFuse } from "#/hooks/useFuse"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { SearchBar } from "../../logi/SearchBar"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { CategoriesTable } from "./CategoriesTable"

const FUSE_OPTIONS = {
	keys: ["name", "slug"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<CategoryWithImageDto>

export default function CategoriesAdminLayout() {
	const { data: categories = [], isLoading, error } = useGetAllCategories()
	const [query, setQuery] = useState("")
	const filteredCategories = useFuse(categories, query, FUSE_OPTIONS)
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useCategoryActions()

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
		if (categories.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					אין קטגוריות עדיין
				</p>
			)
		}
		if (filteredCategories.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					לא נמצאו תוצאות עבור "{query}"
				</p>
			)
		}
		return (
			<CategoriesTable
				categories={filteredCategories}
				onEdit={openEditDialog}
				onDelete={openDeleteDialog}
			/>
		)
	}

	return (
		<>
			<PageHeader
				title="קטגוריות"
				description="ניהול קטגוריות המוצרים"
				actions={
					<Button onClick={openCreateDialog}>
						<Plus />
						קטגוריה חדשה
					</Button>
				}
			/>

			<SearchBar
				className="mb-4 h-10 max-w-sm shrink-0 rounded-md"
				value={query}
				placeholder="חיפוש קטגוריה..."
				onChange={setQuery}
			/>

			<Card className="min-h-0">{renderContent()}</Card>

			<Outlet />
		</>
	)
}
