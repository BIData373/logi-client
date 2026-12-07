import { useNavigate } from "@tanstack/react-router"
import type { CategoryWithImageDto } from "#/api/model"

export function useCategoryActions() {
	const navigate = useNavigate()

	function openCreateDialog() {
		navigate({ to: "/admin/categories/new" })
	}

	function openEditDialog(category: CategoryWithImageDto) {
		navigate({
			to: "/admin/categories/$categoryId",
			params: { categoryId: category.id },
		})
	}

	function openDeleteDialog(category: CategoryWithImageDto) {
		navigate({
			to: "/admin/categories/$categoryId/delete",
			params: { categoryId: category.id },
		})
	}

	return { openCreateDialog, openEditDialog, openDeleteDialog }
}
