import { PermissionType } from "#/mocks/permissions"

interface PermissionLabels {
	singular: string
	plural: string
}

export const PERMISSION_LABELS: Record<PermissionType, PermissionLabels> = {
	[PermissionType.MANAGER]: {
		singular: "מנהל",
		plural: "מנהלים",
	},
	[PermissionType.APPROVER]: {
		singular: "גורם מאשר",
		plural: "גורמים מאשרים",
	},
	[PermissionType.MEMBER]: {
		singular: "חייל",
		plural: "חיילים",
	},
}

// Order the permission levels are shown in (tabs, dropdowns)
export const PERMISSION_TYPES: PermissionType[] = [
	PermissionType.MANAGER,
	PermissionType.APPROVER,
	PermissionType.MEMBER,
]

export const PERMISSION_SELECT_ITEMS = PERMISSION_TYPES.map((value) => ({
	value,
	label: PERMISSION_LABELS[value].singular,
}))
