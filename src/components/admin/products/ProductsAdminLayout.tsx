import { Outlet, useNavigate } from "@tanstack/react-router"
import { Plus } from "lucide-react"
import { useGetAllProducts } from "#/api"
import type { ProductDto } from "#/api/model"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { ProductsTable } from "./ProductsTable"

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const navigate = useNavigate()

	function openCreateDialog() {
		navigate({ to: "/admin/products/new" })
	}

	function openEditDialog(product: ProductDto) {
		navigate({
			to: "/admin/products/$productId",
			params: { productId: String(product.id) },
		})
	}

	function openDeleteDialog(product: ProductDto) {
		navigate({
			to: "/admin/products/$productId/delete",
			params: { productId: String(product.id) },
		})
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
						onDelete={openDeleteDialog}
					/>
				)}
			</Card>
			<Outlet />
		</>
	)
}
