import { useNavigate } from "@tanstack/react-router"
import type { ProductDto } from "#/api/model"

export function useProductActions() {
	const navigate = useNavigate()

	function openCreateDialog() {
		navigate({ to: "/admin/products/new" })
	}

	function openEditDialog(product: ProductDto) {
		navigate({
			to: "/admin/products/$productId",
			params: { productId: product.id },
		})
	}

	function openDeleteDialog(product: ProductDto) {
		navigate({
			to: "/admin/products/$productId/delete",
			params: { productId: product.id },
		})
	}

	return { openCreateDialog, openEditDialog, openDeleteDialog }
}
