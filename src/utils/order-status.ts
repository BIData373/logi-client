// NOTE shold be an enum in the database? 'waiting' | 'done' | 'rejected' | .. ?
export const ORDER_STATUS = {
	done: "הושלם",
	pendingApproval: "ממתין לאישור",
	pendingSupervisor: 'ממתין לאישור רס"פ',
	pendingLogistics: "ממתין לאישור לוגיסטיקה",
	pendingPickup: "ממתין לאיסוף",
	approved: "אושר",
	rejected: "נדחה",
} as const

export const PENDING_STATUS_PREFIX = "ממתין ל"

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

// The statuses a manager can set on an order.
export const ORDER_STATUS_OPTIONS = [
	ORDER_STATUS.pendingSupervisor,
	ORDER_STATUS.pendingLogistics,
	ORDER_STATUS.pendingPickup,
	ORDER_STATUS.rejected,
	ORDER_STATUS.approved,
] as const

export function isOrderStatusOption(
	value: unknown,
): value is (typeof ORDER_STATUS_OPTIONS)[number] {
	return ORDER_STATUS_OPTIONS.some((status) => status === value)
}

export function isFinalStatus(status: string) {
	return status === ORDER_STATUS.approved || status === ORDER_STATUS.rejected
}
