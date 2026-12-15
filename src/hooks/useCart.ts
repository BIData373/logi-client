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
				return queryClient.invalidateQueries({
					queryKey: getGetUserCartQueryKey({ id: cartItem.createdBy }),
				})
			},
		},
	}

	const {
		mutate: createCartItem,
		isPending: isAdding,
		error: addError,
		reset: resetAddError,
	} = useCreateCartItem(cartMutationOptions)

	const {
		mutate: updateCartItem,
		mutateAsync: updateCartItemAsync,
		isPending: isUpdating,
		error: updateError,
		reset: resetUpdateError,
	} = useUpdateCartItem(cartMutationOptions)

	const {
		mutate: removeCartItem,
		isPending: isDeleting,
		error: deleteError,
		reset: resetDeleteError,
	} = useDeleteCartItem(cartMutationOptions)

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
		return updateCartItemAsync({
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
		addError,
		resetAddError,
		deleteCartItem,
		isDeleting,
		deleteError,
		resetDeleteError,
		changeCartItemVariant,
		changeCartItemQuantity,
		isUpdating,
		updateError,
		resetUpdateError,
	}
}
