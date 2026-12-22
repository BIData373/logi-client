import { Box, Calendar, Ticket, User } from "lucide-react"
import type { OrderItemDto } from "#/api/model"
import { formatDate } from "#/utils/date-utils"

export function getOrderDetails(item: OrderItemDto) {
	return {
		product: { icon: Box, text: `מוצר: ${item.variant.product.name}` },
		order_id: { icon: Ticket, text: `מספר הזמנה: ${item.orderId}` },
		order_date: {
			icon: Calendar,
			text: `תאריך הזמנה: ${formatDate(item.createdAt)}`,
		},
		// TODO: show the user's name once the backend can return users
		created_by: { icon: User, text: `הזמנה בעבור: ${item.createdBy}` },
	}
}
