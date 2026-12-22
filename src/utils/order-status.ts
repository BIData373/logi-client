export const ORDER_STATUS = {
	done: "הושלם",
	pendingRasap: 'ממתין לאישור רס"פ',
	pendingLogistics: "ממתין לאישור לוגיסטיקה",
	pendingPickup: "ממתין לאיסוף",
	approved: "אושר",
	rejected: "נדחה",
} as const

export const PENDING_STATUS_PREFIX = "ממתין ל"

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

// The statuses a manager can set on an order.
export const ORDER_STATUS_OPTIONS = [
	ORDER_STATUS.pendingRasap,
	ORDER_STATUS.pendingLogistics,
	ORDER_STATUS.pendingPickup,
	ORDER_STATUS.rejected,
	ORDER_STATUS.approved,
] as const

export type OrderStatusOption = (typeof ORDER_STATUS_OPTIONS)[number]

export function isOrderStatusOption(
	value: unknown,
): value is OrderStatusOption {
	return ORDER_STATUS_OPTIONS.some((status) => status === value)
}

export function isFinalStatus(status: string) {
	return (
		status === ORDER_STATUS.done ||
		status === ORDER_STATUS.approved ||
		status === ORDER_STATUS.rejected
	)
}
