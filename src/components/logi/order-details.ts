import { Calendar, Ticket, User } from "lucide-react"
import type { OrderItemDto } from "#/api/model"
import { formatDate } from "#/utils/date-utils"
import type { GroupedBy } from "#/utils/order-grouping"

export const ORDER_DETAILS = ["order_id", "order_date", "created_by"] as const

type OrderDetail = (typeof ORDER_DETAILS)[number]

// the details all of a group's items share, shown by the group instead of
// by each item
export const GROUP_DETAILS: Record<GroupedBy, readonly OrderDetail[]> = {
	order_id: ORDER_DETAILS,
	order_date: ["order_date"],
	created_by: ["created_by"],
	product: [],
}

export function getOrderDetails(item: OrderItemDto) {
	return {
		order_id: { icon: Ticket, text: `מספר הזמנה: ${item.orderId}` },
		order_date: {
			icon: Calendar,
			text: `תאריך הזמנה: ${formatDate(item.createdAt)}`,
		},
		// TODO: show the user's name once the backend can return users
		created_by: { icon: User, text: `הזמנה בעבור: ${item.createdBy}` },
	}
}
