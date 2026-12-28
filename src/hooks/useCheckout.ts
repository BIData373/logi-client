import { useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import {
	getGetUserCartQueryKey,
	getListMyOrdersQueryKey,
	getListPendingApprovalsQueryKey,
	useCreateOrder,
} from "#/api"
import type { CartItemDto } from "#/api/model"
import { useAppSpace } from "#/hooks/useSpace"

/** Orders the cart in the current space and moves on to the order's summary. */
export function useCheckout() {
	const queryClient = useQueryClient()
	const navigate = useNavigate()
	const space = useAppSpace()
	const { urlName: spaceSlug } = space

	const { mutate, isPending, error } = useCreateOrder({
		mutation: {
			onSuccess: (order) => {
				for (const queryKey of [
					getGetUserCartQueryKey(),
					getListMyOrdersQueryKey(),
					getListPendingApprovalsQueryKey(),
				]) {
					queryClient.invalidateQueries({ queryKey })
				}

				navigate({
					to: "/$spaceSlug/order-completed/$orderId",
					params: { spaceSlug, orderId: order.id },
					// going back shouldn't land on the emptied cart
					replace: true,
				})
			},
		},
	})

	function checkout(cartItems: CartItemDto[]) {
		mutate({
			data: { spaceId: space.id, cartItems: cartItems.map(({ id }) => id) },
		})
	}

	return { checkout, isPending, error }
}
