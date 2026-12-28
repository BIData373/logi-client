import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { useGetAllProducts } from "#/api"
import { DeleteProductDialog } from "#/components/admin/products/DeleteProductDialog"
import { isBi } from "#/utils/env-utils"

export const Route = createFileRoute(
	"/admin/$spaceSlug/products/$productId/delete",
)({
	beforeLoad: ({ params }) => {
		if (!isBi()) {
			throw redirect({ to: "/admin/$spaceSlug/products", params })
		}
	},
	component: DeleteProduct,
})

function DeleteProduct() {
	const { spaceSlug, productId } = Route.useParams()
	const { data: products = [] } = useGetAllProducts()
	const navigate = useNavigate()

	const product = products.find(({ id }) => id === productId)

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/products", params: { spaceSlug } })
	}

	return (
		product && <DeleteProductDialog product={product} onClose={handleClose} />
	)
}
