import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"

export const Route = createFileRoute("/admin/products/$productId/")({
	component: EditProduct,
})

function EditProduct() {
	const { productId } = Route.useParams()
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/products" })
	}

	return <ProductDialog productId={Number(productId)} onClose={handleClose} />
}
