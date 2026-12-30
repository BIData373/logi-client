import { useQueryClient } from "@tanstack/react-query"
import {
	getListPermissionsQueryKey,
	useDeletePermission,
	useListPermissions,
	useUpsertPermission,
} from "#/api"
import type { PermissionType, UserDto } from "#/api/model"

export function usePermissions(spaceId: number) {
	const queryClient = useQueryClient()
	const params = { spaceId }

	const {
		data: permissions = [],
		isLoading,
		error,
	} = useListPermissions(params)

	const mutationOptions = {
		mutation: {
			onSuccess() {
				return queryClient.invalidateQueries({
					queryKey: getListPermissionsQueryKey(params),
				})
			},
		},
	}
	const upsertMutation = useUpsertPermission(mutationOptions)
	const deleteMutation = useDeletePermission(mutationOptions)

	function grantPermission(user: UserDto, type: PermissionType) {
		upsertMutation.mutate({
			data: { username: user.username, spaceId, type },
		})
	}

	function revokePermission(user: UserDto) {
		deleteMutation.mutate({
			params: { username: user.username, spaceId },
		})
	}

	return {
		permissions,
		isLoading,
		error: error ?? upsertMutation.error ?? deleteMutation.error,
		isPending: upsertMutation.isPending || deleteMutation.isPending,
		grantPermission,
		revokePermission,
	}
}
