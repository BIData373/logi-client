import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"
import { isBi } from "#/utils/env-utils"

export const Route = createFileRoute("/admin/$spaceSlug/products/new")({
	beforeLoad: ({ params }) => {
		if (!isBi()) {
			throw redirect({ to: "/admin/$spaceSlug/products", params })
		}
	},
	component: NewProduct,
})

function NewProduct() {
	const { spaceSlug } = Route.useParams()
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/products", params: { spaceSlug } })
	}

	return <ProductDialog onClose={handleClose} />
}
