import { PermissionType } from "#/mocks/permissions"

export const PERMISSION_LABEL: Record<PermissionType, string> = {
	[PermissionType.MANAGER]: "מנהל",
	[PermissionType.APPROVER]: "גורם מאשר",
	[PermissionType.MEMBER]: "חבר",
}

export const PERMISSION_PLURAL_LABEL: Record<PermissionType, string> = {
	[PermissionType.MANAGER]: "מנהלים",
	[PermissionType.APPROVER]: "גורמים מאשרים",
	[PermissionType.MEMBER]: "חברים",
}

export const PERMISSION_ORDER: Record<PermissionType, number> = {
	[PermissionType.MANAGER]: 0,
	[PermissionType.APPROVER]: 1,
	[PermissionType.MEMBER]: 2,
}

export const PERMISSION_TYPES = Object.values(PermissionType).sort(
	(a, b) => PERMISSION_ORDER[a] - PERMISSION_ORDER[b],
)

export const PERMISSION_SELECT_ITEMS = PERMISSION_TYPES.map((value) => ({
	value,
	label: PERMISSION_LABEL[value],
}))
