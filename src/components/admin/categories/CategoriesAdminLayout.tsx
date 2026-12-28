import type { IFuseOptions } from "fuse.js"
import { useListCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { useCategoryActions } from "#/hooks/useCategoryActions"
import { isBi } from "#/utils/env-utils"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { Card } from "../../ui/card"
import { AdminListLayout } from "../AdminListLayout"
import { CategoriesTable } from "./CategoriesTable"

const FUSE_OPTIONS = {
	keys: ["name", "slug"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<CategoryWithImageDto>

export default function CategoriesAdminLayout() {
	const { data: categories = [], isLoading, error } = useListCategories()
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
			onCreate={isBi() ? openCreateDialog : undefined}
			renderTable={(filtered) => (
				<Card className="min-h-0">
					<CategoriesTable
						categories={filtered}
						onEdit={openEditDialog}
						onDelete={openDeleteDialog}
					/>
				</Card>
			)}
		/>
	)
}
