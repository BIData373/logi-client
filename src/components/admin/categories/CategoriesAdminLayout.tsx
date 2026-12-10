import { Outlet } from "@tanstack/react-router"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useGetAllCategories } from "#/api"
import { useCategoryActions } from "#/hooks/useCategoryActions"
import { useFuse } from "#/hooks/useFuse"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { AdminSearchBar } from "../AdminSearchBar"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { CategoriesTable } from "./CategoriesTable"

const FUSE_OPTIONS = { keys: ["name", "slug"], threshold: 0.35 }

export default function CategoriesAdminLayout() {
	const { data: categories = [], isLoading, error } = useGetAllCategories()
	const [query, setQuery] = useState("")
	const filteredCategories = useFuse(categories, query, FUSE_OPTIONS)
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useCategoryActions()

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

			<AdminSearchBar
				value={query}
				placeholder="חיפוש קטגוריה..."
				onChange={setQuery}
			/>

			<Card className="min-h-0">
				{isLoading ? (
					<div className="flex justify-center p-12">
						<Spinner className="size-6" />
					</div>
				) : error ? (
					<p className="p-8 text-center text-destructive-strong">
						{getErrorMessage(error)}
					</p>
				) : categories.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין קטגוריות עדיין
					</p>
				) : filteredCategories.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						לא נמצאו תוצאות עבור "{query}"
					</p>
				) : (
					<CategoriesTable
						categories={filteredCategories}
						onEdit={openEditDialog}
						onDelete={openDeleteDialog}
					/>
				)}
			</Card>

			<Outlet />
		</>
	)
}
