// NOTE shold be an enum in the database? 'waiting' | 'done' | 'rejected' | .. ?
export const ORDER_STATUS = {
	done: "הושלם",
	pendingApproval: "ממתין לאישור",
	approved: "אושר",
	rejected: "נדחה",
} as const

export const PENDING_STATUS_PREFIX = "ממתין ל"

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]
