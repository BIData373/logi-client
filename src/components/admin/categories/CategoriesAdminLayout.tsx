import type { IFuseOptions } from "fuse.js"
import { useGetAllCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { useCategoryActions } from "#/hooks/useCategoryActions"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { AdminListLayout } from "../AdminListLayout"
import { CategoriesTable } from "./CategoriesTable"

const FUSE_OPTIONS = {
	keys: ["name", "slug"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<CategoryWithImageDto>

export default function CategoriesAdminLayout() {
	const { data: categories = [], isLoading, error } = useGetAllCategories()
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useCategoryActions()

	return (
		<AdminListLayout
			title="קטגוריות"
			description="ניהול קטגוריות המוצרים"
			createLabel="קטגוריה חדשה"
			searchPlaceholder="חיפוש קטגוריה..."
			emptyMessage="אין קטגוריות עדיין"
			items={categories}
			isLoading={isLoading}
			error={error}
			fuseOptions={FUSE_OPTIONS}
			onCreate={openCreateDialog}
			renderTable={(filtered) => (
				<CategoriesTable
					categories={filtered}
					onEdit={openEditDialog}
					onDelete={openDeleteDialog}
				/>
			)}
		/>
	)
}
