import { useQueryClient } from "@tanstack/react-query"
import { getGetUserOrdersQueryKey, useUpdateOrder } from "#/api"
import { CURRENT_USER_ID } from "#/components/admin/current-user"

export function useOrderUpdate() {
	const queryClient = useQueryClient()

	const {
		mutate: updateOrder,
		isPending,
		error,
	} = useUpdateOrder({
		mutation: {
			// Must match the list query in OrdersAdminLayout. Don't derive the id
			// from the response: the server's `createdBy` shape differs from the
			// generated client's.
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetUserOrdersQueryKey({ id: CURRENT_USER_ID }),
				})
			},
		},
	})

	return { updateOrder, isPending, error }
}
