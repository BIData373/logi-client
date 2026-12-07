import type { OrderItemDto } from "#/api/model"
import { formatDate } from "./date-utils"

export const GROUPED_BY_OPTIONS = [
	"order_id",
	"order_date",
	"created_by",
	"product",
] as const

export type GroupedBy = (typeof GROUPED_BY_OPTIONS)[number]

export const GROUP_KEYS: Record<
	GroupedBy,
	(item: OrderItemDto) => string | number
> = {
	order_id: (item) => item.orderId,
	order_date: (item) => formatDate(item.createdAt),
	created_by: (item) => item.createdBy,
	product: (item) => item.variant.product.id,
}
