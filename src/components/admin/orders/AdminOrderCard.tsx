import type { OrderDto, StatusDto } from "#/api/model"
import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "#/components/ui/accordion"
import { Badge } from "#/components/ui/badge"
import { formatDate } from "#/utils/date-utils"
import { ORDER_PROGRESS_LABELS } from "#/utils/order-status"
import { Card } from "../../ui/card"
import { AdminOrderItem } from "./AdminOrderItem"

interface AdminOrderCardProps {
	order: OrderDto
	statuses: StatusDto[]
	disabled: boolean
	onStatusChange(orderItemId: number, statusId: number): void
}

export function AdminOrderCard({
	order,
	statuses,
	disabled,
	onStatusChange,
}: AdminOrderCardProps) {
	return (
		<AccordionItem value={order.id} className="shrink-0 not-last:border-b-0">
			<Card>
				<AccordionTrigger className="items-center gap-3 px-4 py-3 hover:no-underline">
					<span className="flex-1">
						<span className="block text-base font-semibold">
							הזמנה {order.id}
						</span>
						<span className="block font-normal text-muted-foreground">
							{order.createdBy.name} · {formatDate(order.createdAt)}
						</span>
					</span>
					<Badge variant="secondary">
						{ORDER_PROGRESS_LABELS[order.status]}
					</Badge>
				</AccordionTrigger>
				<AccordionContent className="border-t border-border pb-0">
					<ul>
						{order.orderItems.map((item) => (
							<AdminOrderItem
								key={item.id}
								item={item}
								statuses={statuses}
								disabled={disabled}
								onStatusChange={(statusId) => onStatusChange(item.id, statusId)}
							/>
						))}
					</ul>
				</AccordionContent>
			</Card>
		</AccordionItem>
	)
}
