import { useNavigate, useParams } from "@tanstack/react-router"
import type { IFuseOptions } from "fuse.js"
import { useGetAllProducts } from "#/api"
import type { ProductDto } from "#/api/model"
import { useProductActions } from "#/hooks/useProductActions"
import { isBi } from "#/utils/env-utils"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { Card } from "../../ui/card"
import { AdminListLayout } from "../AdminListLayout"
import { ProductsTable } from "./ProductsTable"

const FUSE_OPTIONS = {
	keys: ["name", "description"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<ProductDto>

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const navigate = useNavigate()
	const { spaceSlug } = useParams({ from: "/admin/$spaceSlug" })

	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useProductActions()

	function openAddToInventoryDialog(product: ProductDto) {
		navigate({
			to: "/admin/$spaceSlug/products/$productId/add-to-inventory",
			params: { spaceSlug, productId: product.id },
		})
	}

	return (
		<AdminListLayout
			title="מוצרים"
			description="רשימת כל המוצרים. ניתן להוסיף מוצר למלאי של הסביבה"
			createLabel="מוצר חדש"
			onCreate={isBi() ? openCreateDialog : undefined}
			searchPlaceholder="חיפוש מוצר..."
			emptyMessage="אין מוצרים עדיין"
			items={products}
			isLoading={isLoading}
			error={error}
			fuseOptions={FUSE_OPTIONS}
			renderTable={(filtered) => (
				<Card className="min-h-0">
					<ProductsTable
						products={filtered}
						onAddToInventory={openAddToInventoryDialog}
						onEdit={openEditDialog}
						onDelete={openDeleteDialog}
					/>
				</Card>
			)}
		/>
	)
}
