import { Outlet } from "@tanstack/react-router"
import type { IFuseOptions } from "fuse.js"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useGetAllProducts } from "#/api"
import type { ProductDto } from "#/api/model"
import { useFuse } from "#/hooks/useFuse"
import { useProductActions } from "#/hooks/useProductActions"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { SearchBar } from "../../logi/SearchBar"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { ProductsTable } from "./ProductsTable"

const FUSE_OPTIONS = {
	keys: ["name", "description"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<ProductDto>

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const [query, setQuery] = useState("")
	const filteredProducts = useFuse(products, query, FUSE_OPTIONS)
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useProductActions()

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
		if (products.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					אין מוצרים עדיין
				</p>
			)
		}
		if (filteredProducts.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					לא נמצאו תוצאות עבור "{query}"
				</p>
			)
		}
		return (
			<ProductsTable
				products={filteredProducts}
				onEdit={openEditDialog}
				onDelete={openDeleteDialog}
			/>
		)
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

			<SearchBar
				className="mb-4 h-10 max-w-sm shrink-0 rounded-md"
				value={query}
				placeholder="חיפוש מוצר..."
				onChange={setQuery}
			/>

			<Card className="min-h-0">{renderContent()}</Card>
			<Outlet />
		</>
	)
}
