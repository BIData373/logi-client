import { Box, Calendar, type LucideIcon, Ticket, Users } from "lucide-react"
import type { OrderItemDto } from "#/api/model"
import { formatDate } from "./date-utils"

export const GroupedBy = {
	CREATED_BY: "created_by",
	PRODUCT: "product",
	ORDER_ID: "order_id",
	ORDER_DATE: "order_date",
} as const
export type GroupedBy = (typeof GroupedBy)[keyof typeof GroupedBy]

export const GROUPED_BY_OPTIONS = Object.values(GroupedBy)

export interface GroupByConfig {
	label: string
	icon: LucideIcon
	getKey(item: OrderItemDto): string | number
	// the details all of a group's items share, shown by the group instead of
	// by each item
	details: readonly GroupedBy[]
}

export const GROUP_BY_CONFIG: Record<GroupedBy, GroupByConfig> = {
	[GroupedBy.CREATED_BY]: {
		label: "מזמין",
		icon: Users,
		getKey: (item) => item.createdBy.id,
		details: ["created_by"],
	},
	[GroupedBy.PRODUCT]: {
		label: "סוג מוצר",
		icon: Box,
		getKey: (item) => item.variant.product.id,
		details: [GroupedBy.PRODUCT],
	},
	[GroupedBy.ORDER_ID]: {
		label: "מס' הזמנה",
		icon: Ticket,
		getKey: (item) => item.orderId,
		details: [GroupedBy.ORDER_ID, GroupedBy.ORDER_DATE, GroupedBy.CREATED_BY],
	},
	[GroupedBy.ORDER_DATE]: {
		label: "תאריך הזמנה",
		icon: Calendar,
		getKey: (item) => formatDate(item.createdAt),
		details: ["order_date"],
	},
}
