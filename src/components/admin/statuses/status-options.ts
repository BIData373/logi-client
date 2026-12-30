import { OrderProgress, StatusColor } from "#/api/model"
import { ORDER_PROGRESS_LABELS, STATUS_COLORS } from "#/utils/order-status"

interface SelectOption<T> {
	value: T
	label: string
}

export const COLOR_ITEMS: SelectOption<StatusColor>[] = Object.values(
	StatusColor,
).map((value) => ({
	value,
	label: STATUS_COLORS[value].label,
}))

export const PROGRESS_ITEMS: SelectOption<OrderProgress>[] = Object.values(
	OrderProgress,
).map((value) => ({
	value,
	label: ORDER_PROGRESS_LABELS[value],
}))
