import { useApproveOrderItem, useRejectOrderItem } from "#/api"
import { useInvalidateOrders } from "#/hooks/useInvalidateOrders"

export function useOrderApproval() {
	const invalidateOrders = useInvalidateOrders()
	const mutation = { onSuccess: invalidateOrders }

	const approve = useApproveOrderItem({ mutation })
	const reject = useRejectOrderItem({ mutation })

	function approveOrderItem(id: number) {
		approve.mutate({ pathParams: { id } })
	}

	function rejectOrderItem(id: number) {
		reject.mutate({ pathParams: { id } })
	}

	return {
		approveOrderItem,
		rejectOrderItem,
		error: approve.error ?? reject.error,
		isPending: approve.isPending || reject.isPending,
	}
}
