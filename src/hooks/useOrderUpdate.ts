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
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetUserOrdersQueryKey({ id: CURRENT_USER_ID }),
				})
			},
		},
	})

	return { updateOrder, isPending, error }
}
