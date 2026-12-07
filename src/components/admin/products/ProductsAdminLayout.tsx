import { Outlet } from "@tanstack/react-router"
import { Plus } from "lucide-react"
import { useGetAllProducts } from "#/api"
import { useProductActions } from "#/hooks/useProductActions"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { ProductsTable } from "./ProductsTable"

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useProductActions()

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
