import { Outlet } from "@tanstack/react-router"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useGetAllProducts } from "#/api"
import { useFuse } from "#/hooks/useFuse"
import { useProductActions } from "#/hooks/useProductActions"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { AdminSearchBar } from "../AdminSearchBar"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { ProductsTable } from "./ProductsTable"

const FUSE_OPTIONS = { keys: ["name", "description"], threshold: 0.35 }

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const [query, setQuery] = useState("")
	const filteredProducts = useFuse(products, query, FUSE_OPTIONS)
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

			<AdminSearchBar
				value={query}
				placeholder="חיפוש מוצר..."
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
				) : products.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין מוצרים עדיין
					</p>
				) : filteredProducts.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						לא נמצאו תוצאות עבור "{query}"
					</p>
				) : (
					<ProductsTable
						products={filteredProducts}
						onEdit={openEditDialog}
						onDelete={openDeleteDialog}
					/>
				)}
			</Card>
			<Outlet />
		</>
	)
}
