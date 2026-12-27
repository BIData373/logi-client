import { PermissionType } from "#/api/model"
import { useAppSpace } from "#/hooks/useSpace"
import { isPermitted } from "#/utils/permissions"

/** Whether the current user may approve the orders of the current space. */
export function useCanApproveOrders() {
	const { space } = useAppSpace()

	return isPermitted(PermissionType.APPROVER, space.permissionType)
}
