import { Box, Calendar, type LucideIcon, Ticket, Users } from "lucide-react"
import type { OrderItemDto } from "#/api/model"
import { formatDate } from "./date-utils"

export const GROUPED_BY_OPTIONS = [
	"created_by",
	"product",
	"order_id",
	"order_date",
] as const
export type GroupedBy = (typeof GROUPED_BY_OPTIONS)[number]

export const ORDER_DETAILS = ["order_id", "order_date", "created_by"] as const
export type OrderDetail = (typeof ORDER_DETAILS)[number]

interface GroupByConfig {
	label: string
	icon: LucideIcon
	getKey(item: OrderItemDto): string | number
	// the details all of a group's items share, shown by the group instead of
	// by each item
	details: readonly OrderDetail[]
}

export const GROUP_BY_CONFIG: Record<GroupedBy, GroupByConfig> = {
	created_by: {
		label: "מזמין",
		icon: Users,
		getKey: (item) => item.createdBy,
		details: ["created_by"],
	},
	product: {
		label: "סוג מוצר",
		icon: Box,
		getKey: (item) => item.variant.product.id,
		details: [],
	},
	order_id: {
		label: "מס' הזמנה",
		icon: Ticket,
		getKey: (item) => item.orderId,
		details: ORDER_DETAILS,
	},
	order_date: {
		label: "תאריך הזמנה",
		icon: Calendar,
		getKey: (item) => formatDate(item.createdAt),
		details: ["order_date"],
	},
}
