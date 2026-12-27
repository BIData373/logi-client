import { OrderProgress, type StatusColor } from "#/api/model"

export const ORDER_PROGRESS_LABELS: Record<OrderProgress, string> = {
	[OrderProgress.in_progress]: "בטיפול",
	[OrderProgress.done]: "הושלם",
	[OrderProgress.rejected]: "נדחה",
}

export const STATUS_COLOR_CLASSES: Record<StatusColor, string> = {
	red: "bg-red-100 text-red-800",
	orange: "bg-orange-100 text-orange-800",
	yellow: "bg-yellow-100 text-yellow-800",
	green: "bg-green-100 text-green-800",
	blue: "bg-blue-100 text-blue-800",
	purple: "bg-purple-100 text-purple-800",
	gray: "bg-gray-100 text-gray-800",
}

// Solid variants of the colors above, for marks that hold no text
export const STATUS_BAR_CLASSES: Record<StatusColor, string> = {
	red: "bg-red-500",
	orange: "bg-orange-500",
	yellow: "bg-yellow-500",
	green: "bg-green-500",
	blue: "bg-blue-500",
	purple: "bg-purple-500",
	gray: "bg-gray-500",
}
