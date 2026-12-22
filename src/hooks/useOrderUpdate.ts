import { useQueryClient } from "@tanstack/react-query"
import { getGetUserOrdersQueryKey, useUpdateOrder } from "#/api"
import { CURRENT_USER_ID } from "#/components/admin/current-user"
import type { OrderStatusOption } from "#/utils/order-status"

export function useOrderUpdate() {
	const queryClient = useQueryClient()

	const { mutate, mutateAsync, isPending, error, reset } = useUpdateOrder({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetUserOrdersQueryKey({ id: CURRENT_USER_ID }),
				})
			},
		},
	})

	function updateStatus(orderId: number, status: OrderStatusOption) {
		mutate({ pathParams: { id: orderId }, data: { status } })
	}

	async function updateEstimatedDate(orderId: number, estimatedDate: Date) {
		await mutateAsync({ pathParams: { id: orderId }, data: { estimatedDate } })
	}

	return { updateStatus, updateEstimatedDate, isPending, error, reset }
}
