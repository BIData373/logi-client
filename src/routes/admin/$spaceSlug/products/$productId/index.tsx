import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"

export const Route = createFileRoute("/admin/$spaceSlug/products/$productId/")({
	component: EditProduct,
})

function EditProduct() {
	const { spaceSlug, productId } = Route.useParams()
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/products", params: { spaceSlug } })
	}

	return <ProductDialog productId={productId} onClose={handleClose} />
}
