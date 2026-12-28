import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"
import { isBi } from "#/utils/env-utils"

export const Route = createFileRoute("/admin/$spaceSlug/products/$productId/")({
	beforeLoad: ({ params }) => {
		if (!isBi()) {
			throw redirect({ to: "/admin/$spaceSlug/products", params })
		}
	},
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
