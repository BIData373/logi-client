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

// Order the permission levels are shown in (tabs, dropdowns)
export const PERMISSION_TYPES: PermissionType[] = [
	PermissionType.MANAGER,
	PermissionType.APPROVER,
	PermissionType.MEMBER,
]

export const PERMISSION_SELECT_ITEMS = PERMISSION_TYPES.map((value) => ({
	value,
	label: PERMISSION_LABEL[value],
}))
