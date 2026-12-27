import { useQueryClient } from "@tanstack/react-query"
import {
	getListMyOrdersQueryKey,
	getListPendingApprovalsQueryKey,
	getListSpaceOrdersQueryKey,
	getListStatusesQueryKey,
} from "#/api"

/** Refetches the statuses, and the orders that show them. */
export function useInvalidateStatuses() {
	const queryClient = useQueryClient()

	return function invalidateStatuses() {
		for (const queryKey of [
			getListStatusesQueryKey(),
			getListSpaceOrdersQueryKey(),
			getListPendingApprovalsQueryKey(),
			getListMyOrdersQueryKey(),
		]) {
			queryClient.invalidateQueries({ queryKey })
		}
	}
}
