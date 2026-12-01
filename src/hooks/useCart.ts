import { useQueryClient } from "@tanstack/react-query"
import {
	getGetUserCartQueryKey,
	useCreateCartItem,
	useDeleteCartItem,
	useUpdateCartItem,
} from "#/api"
import type { CartItemDto } from "#/api/model"

export default function useCart() {
	const queryClient = useQueryClient()
	const cartMutationOptions = {
		mutation: {
			onSuccess: (cartItem: CartItemDto) => {
				queryClient.invalidateQueries({
					queryKey: getGetUserCartQueryKey({ id: cartItem.id }),
				})
			},
		},
	}

	const { mutateAsync: createCartItem, isPending: isAdding } =
		useCreateCartItem(cartMutationOptions)

	const { mutateAsync: updateCartItem, isPending: isUpdating } =
		useUpdateCartItem(cartMutationOptions)

	const { mutateAsync: removeCartItem, isPending: isDeleting } =
		useDeleteCartItem(cartMutationOptions)

	function addToCart(variantId: number, quantity: number) {
		return createCartItem({
			pathParams: {
				variantId,
			},
			data: {
				quantity,
			},
		})
	}

	function deleteCartItem(id: number) {
		return removeCartItem({
			pathParams: {
				id,
			},
		})
	}

	function changeCartItemVariant(cartItemId: number, _variantId: number) {
		return updateCartItem({
			pathParams: {
				id: cartItemId,
			},
			data: {
				quantity: 1, // TODO Backend doesn't have variant patching rn
			},
		})
	}

	function changeCartItemQuantity(cartItemId: number, quantity: number) {
		return updateCartItem({
			pathParams: {
				id: cartItemId,
			},
			data: {
				quantity,
			},
		})
	}
	return {
		addToCart,
		isAdding,
		deleteCartItem,
		isDeleting,
		changeCartItemVariant,
		changeCartItemQuantity,
		isUpdating,
	}
}
