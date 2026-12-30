import { OrderProgress, type StatusColor } from "#/api/model"

export const ORDER_PROGRESS_LABELS: Record<OrderProgress, string> = {
	[OrderProgress.in_progress]: "בטיפול",
	[OrderProgress.done]: "הושלם",
	[OrderProgress.rejected]: "נדחה",
}

interface StatusColorConfig {
	label: string
	badgeClass: string
	// solid variant, for marks that hold no text
	dotClass: string
}

export const STATUS_COLORS: Record<StatusColor, StatusColorConfig> = {
	red: {
		label: "אדום",
		badgeClass: "bg-red-100 text-red-800",
		dotClass: "bg-red-500",
	},
	orange: {
		label: "כתום",
		badgeClass: "bg-orange-100 text-orange-800",
		dotClass: "bg-orange-500",
	},
	yellow: {
		label: "צהוב",
		badgeClass: "bg-yellow-100 text-yellow-800",
		dotClass: "bg-yellow-500",
	},
	green: {
		label: "ירוק",
		badgeClass: "bg-green-100 text-green-800",
		dotClass: "bg-green-500",
	},
	blue: {
		label: "כחול",
		badgeClass: "bg-blue-100 text-blue-800",
		dotClass: "bg-blue-500",
	},
	purple: {
		label: "סגול",
		badgeClass: "bg-purple-100 text-purple-800",
		dotClass: "bg-purple-500",
	},
	gray: {
		label: "אפור",
		badgeClass: "bg-gray-100 text-gray-800",
		dotClass: "bg-gray-500",
	},
}
