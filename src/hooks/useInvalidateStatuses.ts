import { useQueryClient } from "@tanstack/react-query"
import { getListStatusesQueryKey } from "#/api"
import { useInvalidateOrders } from "#/hooks/useInvalidateOrders"

/** Refetches the statuses, and the orders that show them. */
export function useInvalidateStatuses() {
	const queryClient = useQueryClient()
	const invalidateOrders = useInvalidateOrders()

	return function invalidateStatuses() {
		queryClient.invalidateQueries({ queryKey: getListStatusesQueryKey() })
		invalidateOrders()
	}
}
