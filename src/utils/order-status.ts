export const ORDER_STATUS = {
	done: "הושלם",
	pendingApproval: "ממתין לאישור",
	approved: "אושר",
	rejected: "נדחה",
} as const

// every status that is still waiting on something starts with this
export const PENDING_STATUS_PREFIX = "ממתין ל"
