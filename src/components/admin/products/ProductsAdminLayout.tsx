import { Plus } from "lucide-react"
import { useState } from "react"
import { useGetAllProducts } from "#/api"
import type { ProductDto } from "#/api/model"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { DeleteProductDialog } from "./DeleteProductDialog"
import { ProductDialog } from "./ProductDialog"
import { ProductsTable } from "./ProductsTable"

type DialogState = { mode: "create" } | { mode: "edit"; id: number } | null

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const [dialog, setDialog] = useState<DialogState>(null)
	const [deleting, setDeleting] = useState<ProductDto | null>(null)

	function openCreateDialog() {
		return setDialog({ mode: "create" })
	}

	function openEditDialog(product: ProductDto) {
		return setDialog({ mode: "edit", id: product.id })
	}
	function closeDialog() {
		return setDialog(null)
	}
	function closeDeleteDialog() {
		return setDeleting(null)
	}

	return (
		<>
			<PageHeader
				title="מוצרים"
				description="הוספה, עריכה ומחיקה של מוצרים והסוגים שלהם"
				actions={
					<Button onClick={openCreateDialog}>
						<Plus />
						מוצר חדש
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
				) : products.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין מוצרים עדיין
					</p>
				) : (
					<ProductsTable
						products={products}
						onEdit={openEditDialog}
						onDelete={setDeleting}
					/>
				)}
			</Card>

			<ProductDialog
				open={dialog !== null}
				productId={dialog?.mode === "edit" ? dialog.id : undefined}
				onOpenChange={(open) => !open && closeDialog()}
			/>

			<DeleteProductDialog product={deleting} onClose={closeDeleteDialog} />
		</>
	)
}
