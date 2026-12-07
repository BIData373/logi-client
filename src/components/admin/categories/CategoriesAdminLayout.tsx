import { Plus } from "lucide-react"
import { useState } from "react"
import { useGetAllCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { CategoriesTable } from "./CategoriesTable"
import { CategoryDialog } from "./CategoryDialog"
import { DeleteCategoryDialog } from "./DeleteCategoryDialog"

type DialogState =
	| { mode: "create" }
	| { mode: "edit"; category: CategoryWithImageDto }
	| null

export default function CategoriesAdminLayout() {
	const { data: categories = [], isLoading, error } = useGetAllCategories()
	const [dialog, setDialog] = useState<DialogState>(null)
	const [deleting, setDeleting] = useState<CategoryWithImageDto | null>(null)

	function openCreateDialog() {
		setDialog({ mode: "create" })
	}

	function openEditDialog(category: CategoryWithImageDto) {
		setDialog({ mode: "edit", category })
	}

	function closeDialog() {
		setDialog(null)
	}

	function closeDeleteDialog() {
		setDeleting(null)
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
						onDelete={setDeleting}
					/>
				)}
			</Card>

			<CategoryDialog
				open={dialog !== null}
				category={dialog?.mode === "edit" ? dialog.category : undefined}
				onOpenChange={(open) => !open && closeDialog()}
			/>

			<DeleteCategoryDialog category={deleting} onClose={closeDeleteDialog} />
		</>
	)
}
