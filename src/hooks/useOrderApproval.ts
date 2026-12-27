import { useQueryClient } from "@tanstack/react-query"
import {
	getListMyOrdersQueryKey,
	getListPendingApprovalsQueryKey,
	getListSpaceOrdersQueryKey,
	useApproveOrderItem,
	useRejectOrderItem,
} from "#/api"
import type { OrderItemDto } from "#/api/model"

export function useOrderApproval() {
	const queryClient = useQueryClient()
	const mutation = {
		onSuccess() {
			return Promise.all(
				[
					getListPendingApprovalsQueryKey(),
					getListMyOrdersQueryKey(),
					getListSpaceOrdersQueryKey(),
				].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
			)
		},
	}

	const approve = useApproveOrderItem({ mutation })
	const reject = useRejectOrderItem({ mutation })

	function approveOrderItem({ id }: OrderItemDto) {
		approve.mutate({ pathParams: { id } })
	}

	function rejectOrderItem({ id }: OrderItemDto) {
		reject.mutate({ pathParams: { id } })
	}

	return {
		approveOrderItem,
		rejectOrderItem,
		error: approve.error ?? reject.error,
		isPending: approve.isPending || reject.isPending,
	}
}
