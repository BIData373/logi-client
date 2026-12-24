import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type { UserDto } from "#/api/model"
import {
	deletePermission,
	getAllUsers,
	getGetAllUsersQueryKey,
	getListPermissionsQueryKey,
	listPermissions,
	type PermissionType,
	upsertPermission,
} from "#/mocks/permissions"

// Backed by an in-memory mock until the server implements permissions.
// To go live, replace the `#/mocks/permissions` imports with the orval
// generated endpoints/hooks; the returned shape can stay the same.
export function usePermissions(spaceId: number) {
	const queryClient = useQueryClient()
	const queryKey = getListPermissionsQueryKey({ spaceId })

	const {
		data: permissions = [],
		isLoading,
		error,
	} = useQuery({
		queryKey,
		queryFn: () => listPermissions({ spaceId }),
	})

	function invalidate() {
		return queryClient.invalidateQueries({ queryKey })
	}

	const upsertMutation = useMutation({
		mutationFn: upsertPermission,
		onSuccess: invalidate,
	})

	const deleteMutation = useMutation({
		mutationFn: deletePermission,
		onSuccess: invalidate,
	})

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

export function useAllUsers() {
	return useQuery({
		queryKey: getGetAllUsersQueryKey(),
		queryFn: getAllUsers,
	})
}
