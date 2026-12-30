import { useUpdateOrder } from "#/api"
import { useInvalidateOrders } from "#/hooks/useInvalidateOrders"

export function useUpdateEstimatedDate() {
	const invalidateOrders = useInvalidateOrders()
	const { mutate, isPending, error, reset } = useUpdateOrder({
		mutation: { onSuccess: invalidateOrders },
	})

	function updateEstimatedDate(
		orderId: number,
		estimatedDate: Date,
		onSuccess: () => void,
	) {
		mutate(
			{ pathParams: { id: orderId }, data: { estimatedDate } },
			{ onSuccess },
		)
	}

	return { updateEstimatedDate, isPending, error, reset }
}
