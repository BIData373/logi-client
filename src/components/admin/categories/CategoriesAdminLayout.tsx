import { Outlet, useNavigate } from "@tanstack/react-router"
import { Plus } from "lucide-react"
import { useGetAllCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { CategoriesTable } from "./CategoriesTable"

export default function CategoriesAdminLayout() {
	const { data: categories = [], isLoading, error } = useGetAllCategories()
	const navigate = useNavigate()

	function openCreateDialog() {
		navigate({ to: "/admin/categories/new" })
	}

	function openEditDialog(category: CategoryWithImageDto) {
		navigate({
			to: "/admin/categories/$categoryId",
			params: { categoryId: category.id },
		})
	}

	function openDeleteDialog(category: CategoryWithImageDto) {
		navigate({
			to: "/admin/categories/$categoryId/delete",
			params: { categoryId: category.id },
		})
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
				) : (
					<CategoriesTable
						categories={categories}
						onEdit={openEditDialog}
						onDelete={openDeleteDialog}
					/>
				)}
			</Card>

			<Outlet />
		</>
	)
}
