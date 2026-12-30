import { useUpdateOrderItem } from "#/api"
import { useInvalidateOrders } from "#/hooks/useInvalidateOrders"

/** Lets a manager move an order item to any of the space's statuses. */
export function useUpdateOrderStatus() {
	const invalidateOrders = useInvalidateOrders()
	const { mutate, isPending, error } = useUpdateOrderItem({
		mutation: { onSuccess: invalidateOrders },
	})

	function updateStatus(orderItemId: number, statusId: number) {
		mutate({ pathParams: { id: orderItemId }, data: { statusId } })
	}

	return { updateStatus, isPending, error }
}
