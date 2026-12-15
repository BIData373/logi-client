import type { IFuseOptions } from "fuse.js"
import { useGetAllProducts } from "#/api"
import type { ProductDto } from "#/api/model"
import { useProductActions } from "#/hooks/useProductActions"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { AdminListLayout } from "../AdminListLayout"
import { ProductsTable } from "./ProductsTable"

const FUSE_OPTIONS = {
	keys: ["name", "description"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<ProductDto>

export default function ProductsAdminLayout() {
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useProductActions()

	return (
		<AdminListLayout
			title="מוצרים"
			description="הוספה, עריכה ומחיקה של מוצרים והסוגים שלהם"
			createLabel="מוצר חדש"
			searchPlaceholder="חיפוש מוצר..."
			emptyMessage="אין מוצרים עדיין"
			items={products}
			isLoading={isLoading}
			error={error}
			fuseOptions={FUSE_OPTIONS}
			onCreate={openCreateDialog}
			renderTable={(filtered) => (
				<ProductsTable
					products={filtered}
					onEdit={openEditDialog}
					onDelete={openDeleteDialog}
				/>
			)}
		/>
	)
}
