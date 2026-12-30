import { useQueryClient } from "@tanstack/react-query"
import {
	getListMyOrdersQueryKey,
	getListPendingApprovalsQueryKey,
	getListSpaceOrdersQueryKey,
} from "#/api"

/** Refetches every list that shows orders. */
export function useInvalidateOrders() {
	const queryClient = useQueryClient()

	return function invalidateOrders() {
		return Promise.all(
			[
				getListSpaceOrdersQueryKey(),
				getListPendingApprovalsQueryKey(),
				getListMyOrdersQueryKey(),
			].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
		)
	}
}
