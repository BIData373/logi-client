import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useGetAllProducts } from "#/api"
import { AddToInventoryDialog } from "#/components/admin/products/AddToInventoryDialog"
import { useCurrentSpace } from "#/hooks/useSpace"

export const Route = createFileRoute(
	"/admin/$spaceSlug/products/$productId/add-to-inventory",
)({
	component: AddToInventory,
})

function AddToInventory() {
	const { spaceSlug, productId } = Route.useParams()
	const { data: products = [] } = useGetAllProducts()
	const { space } = useCurrentSpace()
	const navigate = useNavigate()

	const product = products.find(({ id }) => id === productId)

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/products", params: { spaceSlug } })
	}

	return (
		product &&
		space && (
			<AddToInventoryDialog
				product={product}
				space={space}
				onClose={handleClose}
			/>
		)
	)
}
