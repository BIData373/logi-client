import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useGetAllProducts } from "#/api"
import { DeleteProductDialog } from "#/components/admin/products/DeleteProductDialog"

export const Route = createFileRoute("/admin/products/$productId/delete")({
	component: DeleteProduct,
})

function DeleteProduct() {
	const { productId } = Route.useParams()
	const { data: products = [] } = useGetAllProducts()
	const navigate = useNavigate()

	const product = products.find(({ id }) => id === Number(productId))

	function handleClose() {
		navigate({ to: "/admin/products" })
	}

	return (
		product && <DeleteProductDialog product={product} onClose={handleClose} />
	)
}
