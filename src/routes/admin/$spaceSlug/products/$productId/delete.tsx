import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useGetAllProducts } from "#/api"
import { DeleteProductDialog } from "#/components/admin/products/DeleteProductDialog"
import { requireBi } from "#/utils/bi-guard"

export const Route = createFileRoute(
	"/admin/$spaceSlug/products/$productId/delete",
)({
	beforeLoad: requireBi("/admin/$spaceSlug/products"),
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
