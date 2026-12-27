import { OrderProgress, StatusColor } from "#/api/model"

const COLOR_LABELS: Record<StatusColor, string> = {
	red: "אדום",
	orange: "כתום",
	yellow: "צהוב",
	green: "ירוק",
	blue: "כחול",
	purple: "סגול",
	gray: "אפור",
}

export const COLOR_ITEMS = Object.values(StatusColor).map((value) => ({
	value,
	label: COLOR_LABELS[value],
}))

/** What a status means for the items in it. */
export const PROGRESS_ITEMS = [
	{ value: OrderProgress.in_progress, label: "בטיפול" },
	{ value: OrderProgress.done, label: "הושלם" },
	{ value: OrderProgress.rejected, label: "נדחה" },
]
