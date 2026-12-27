import { cn } from "cn"
import { Calendar } from "lucide-react"
import type { OrderItemDto } from "#/api/model"
import { Badge } from "#/components/ui/badge"
import { Card } from "#/components/ui/card"
import { Separator } from "#/components/ui/separator"
import { formatDate } from "#/utils/date-utils"
import { STATUS_COLOR_CLASSES } from "#/utils/order-status"
import { InfoRow } from "./InfoRow"
import { OrderLineItem } from "./OrderLineItem"

interface OrderCardProps {
	item: OrderItemDto
	className?: string
}

export function OrderCard({ item, className }: OrderCardProps) {
	return (
		<Card className={cn(className)}>
			<div className="p-2">
				<OrderLineItem variant={item.variant} />
			</div>
			<Separator />
			<div className="flex flex-wrap items-center justify-between gap-2 p-4">
				<InfoRow icon={Calendar}>
					תאריך הזמנה: {formatDate(item.createdAt)}
				</InfoRow>
				<Badge className={STATUS_COLOR_CLASSES[item.status.color]}>
					{item.status.label}
				</Badge>
			</div>
		</Card>
	)
}
