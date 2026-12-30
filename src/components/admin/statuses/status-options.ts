import { OrderProgress, StatusColor } from "#/api/model"
import { ORDER_PROGRESS_LABELS, STATUS_COLORS } from "#/utils/order-status"

export const COLOR_ITEMS = Object.values(StatusColor).map((value) => ({
	value,
	label: STATUS_COLORS[value].label,
}))

export const PROGRESS_ITEMS = Object.values(OrderProgress).map((value) => ({
	value,
	label: ORDER_PROGRESS_LABELS[value],
}))
