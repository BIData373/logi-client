import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { ProductDialog } from "#/components/admin/products/ProductDialog"

export const Route = createFileRoute("/admin/products/new")({
	component: NewProduct,
})

function NewProduct() {
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/products" })
	}

	return <ProductDialog onClose={handleClose} />
}
