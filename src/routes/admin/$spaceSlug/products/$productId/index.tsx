import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"
import { requireBi } from "#/utils/bi-guard"

export const Route = createFileRoute("/admin/$spaceSlug/products/$productId/")({
	beforeLoad: requireBi("/admin/$spaceSlug/products"),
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
