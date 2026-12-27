import { useQueryClient } from "@tanstack/react-query"
import {
	getListMyOrdersQueryKey,
	getListPendingApprovalsQueryKey,
	getListSpaceOrdersQueryKey,
	useUpdateOrderItem,
} from "#/api"

/** Lets a manager move an order item to any of the space's statuses. */
export function useUpdateOrderStatus() {
	const queryClient = useQueryClient()
	const { mutate, isPending, error } = useUpdateOrderItem({
		mutation: {
			onSuccess() {
				return Promise.all(
					[
						getListSpaceOrdersQueryKey(),
						getListPendingApprovalsQueryKey(),
						getListMyOrdersQueryKey(),
					].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
				)
			},
		},
	})

	function updateStatus(orderItemId: number, statusId: number) {
		mutate({ pathParams: { id: orderItemId }, data: { statusId } })
	}

	return { updateStatus, isPending, error }
}
