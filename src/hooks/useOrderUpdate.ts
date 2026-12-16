import { useQueryClient } from "@tanstack/react-query"
import { getGetUserOrdersQueryKey, useUpdateOrder } from "#/api"
import type { OrderDto } from "#/api/model"

export function useOrderUpdate() {
	const queryClient = useQueryClient()

	const {
		mutate: updateOrder,
		isPending,
		error,
	} = useUpdateOrder({
		mutation: {
			onSuccess: ({ createdBy }: OrderDto) => {
				queryClient.invalidateQueries({
					queryKey: getGetUserOrdersQueryKey({ id: createdBy }),
				})
			},
		},
	})

	return { updateOrder, isPending, error }
}
