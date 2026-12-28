import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"
import { requireBi } from "#/utils/bi-guard"

export const Route = createFileRoute("/admin/$spaceSlug/products/new")({
	beforeLoad: requireBi("/admin/$spaceSlug/products"),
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
