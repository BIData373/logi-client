import type { OrderItemDto } from "#/api/model"
import { formatDate } from "./date-utils"

export type GroupedBy = "order_id" | "order_date" | "created_by" | "product"

export const GROUP_KEYS: Record<
	GroupedBy,
	(item: OrderItemDto) => string | number
> = {
	order_id: (item) => item.orderId,
	order_date: (item) => formatDate(item.createdAt),
	created_by: (item) => item.createdBy,
	product: (item) => item.variant.product.id,
}
