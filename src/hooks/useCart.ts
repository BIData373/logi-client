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

	const { mutate: mutateCreate, isPending: isAdding } =
		useCreateCartItem(cartMutationOptions)

	const { mutate: mutateUpdate, isPending: isUpdating } =
		useUpdateCartItem(cartMutationOptions)

	const { mutate: mutateDelete, isPending: isDeleting } =
		useDeleteCartItem(cartMutationOptions)

	function addToCart(variantId: number, quantity: number) {
		mutateCreate({
			pathParams: {
				variantId,
			},
			data: {
				quantity,
			},
		})
	}

	function deleteCartItem(id: number) {
		mutateDelete({
			pathParams: {
				id,
			},
		})
	}

	function changeCartItemVariant(cartItemId: number, _variantId: number) {
		mutateUpdate({
			pathParams: {
				id: cartItemId,
			},
			data: {
				quantity: 1, // TODO Backend doesn't have variant patching rn
			},
		})
	}

	function changeCartItemQuantity(cartItemId: number, quantity: number) {
		mutateUpdate({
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
