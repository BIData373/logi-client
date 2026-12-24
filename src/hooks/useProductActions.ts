import { useNavigate, useParams } from "@tanstack/react-router"
import type { ProductDto } from "#/api/model"

export function useProductActions() {
	const navigate = useNavigate()
	const { spaceSlug } = useParams({ from: "/admin/$spaceSlug" })

	function openCreateDialog() {
		navigate({ to: "/admin/$spaceSlug/products/new", params: { spaceSlug } })
	}

	function openEditDialog(product: ProductDto) {
		navigate({
			to: "/admin/$spaceSlug/products/$productId",
			params: { spaceSlug, productId: product.id },
		})
	}

	function openDeleteDialog(product: ProductDto) {
		navigate({
			to: "/admin/$spaceSlug/products/$productId/delete",
			params: { spaceSlug, productId: product.id },
		})
	}

	return { openCreateDialog, openEditDialog, openDeleteDialog }
}
