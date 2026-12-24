import { useNavigate, useParams } from "@tanstack/react-router"
import type { CategoryWithImageDto } from "#/api/model"

export function useCategoryActions() {
	const navigate = useNavigate()
	const { spaceSlug } = useParams({ from: "/admin/$spaceSlug" })

	function openCreateDialog() {
		navigate({ to: "/admin/$spaceSlug/categories/new", params: { spaceSlug } })
	}

	function openEditDialog(category: CategoryWithImageDto) {
		navigate({
			to: "/admin/$spaceSlug/categories/$categoryId",
			params: { spaceSlug, categoryId: category.id },
		})
	}

	function openDeleteDialog(category: CategoryWithImageDto) {
		navigate({
			to: "/admin/$spaceSlug/categories/$categoryId/delete",
			params: { spaceSlug, categoryId: category.id },
		})
	}

	return { openCreateDialog, openEditDialog, openDeleteDialog }
}
