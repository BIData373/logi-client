import { PermissionType } from "#/api/model"

// The permissions that satisfy each required level
export const ALLOWED_TYPES: Record<PermissionType, PermissionType[]> = {
	[PermissionType.MEMBER]: [
		PermissionType.MEMBER,
		PermissionType.APPROVER,
		PermissionType.MANAGER,
	],
	[PermissionType.APPROVER]: [PermissionType.APPROVER, PermissionType.MANAGER],
	[PermissionType.MANAGER]: [PermissionType.MANAGER],
}

export function isPermitted(
	required: PermissionType,
	permission: PermissionType | null | undefined,
) {
	return !!permission && ALLOWED_TYPES[required].includes(permission)
}
