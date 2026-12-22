import { useQueryClient } from "@tanstack/react-query"
import { getGetUserOrdersQueryKey, useUpdateOrderItem } from "#/api"
import type { UpdateOrderItemDtoStatus } from "#/api/model"
import { CURRENT_USER_ID } from "#/components/admin/current-user"
import { ORDER_STATUS, type OrderStatus } from "#/utils/order-status"

export function useOrderApproval() {
	const queryClient = useQueryClient()
	const {
		mutate: updateOrderItem,
		error,
		isPending,
	} = useUpdateOrderItem({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetUserOrdersQueryKey({ id: CURRENT_USER_ID }),
				})
			},
		},
	})

	// TODO: approve and reject properly once the backend has an approval flow
	// (permission check, who decided and when) instead of patching the status
	function setStatus(orderItemId: number, status: OrderStatus) {
		updateOrderItem({
			pathParams: { id: orderItemId },
			data: {
				// The server's swagger types `status` as an object (an undecorated
				// type on its DTO), but it's a plain string at runtime.
				status: status as unknown as UpdateOrderItemDtoStatus,
			},
		})
	}

	function approveOrderItem(orderItemId: number) {
		setStatus(orderItemId, ORDER_STATUS.approved)
	}

	function rejectOrderItem(orderItemId: number) {
		setStatus(orderItemId, ORDER_STATUS.rejected)
	}

	return { approveOrderItem, rejectOrderItem, error, isPending }
}
