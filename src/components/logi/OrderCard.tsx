import { Link } from "@tanstack/react-router"
import { cn } from "cn"
import { Calendar, ChevronLeft, Ticket } from "lucide-react"
import type { OrderDto } from "#/api/model"
import { Badge } from "#/components/ui/badge"
import { Card } from "#/components/ui/card"
import { Separator } from "#/components/ui/separator"
import { useAppSpace } from "#/hooks/useSpace"
import { formatDate } from "#/utils/date-utils"
import { STATUS_COLORS } from "#/utils/order-status"
import { InfoRow } from "./InfoRow"
import { OrderLineItem } from "./OrderLineItem"

interface OrderCardProps {
	order: OrderDto
	className?: string
}

export function OrderCard({ order, className }: OrderCardProps) {
	const { urlName: spaceSlug } = useAppSpace()

	return (
		<Link
			to="/$spaceSlug/order/$orderId"
			params={{ spaceSlug, orderId: order.id }}
			className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
		>
			<Card className={cn(className)}>
				<div className="flex items-center justify-between gap-2 p-4">
					<div>
						<InfoRow icon={Ticket} primary>
							הזמנה {order.id}
						</InfoRow>
						<InfoRow icon={Calendar}>
							תאריך הזמנה: {formatDate(order.createdAt)}
						</InfoRow>
					</div>
					<ChevronLeft className="size-5 shrink-0 text-muted-foreground" />
				</div>
				<Separator />
				<ul>
					{order.orderItems.map((item) => (
						<li
							key={item.id}
							className="flex items-center justify-between gap-2 p-2"
						>
							<OrderLineItem variant={item.variant} quantity={item.quantity} />
							<Badge className={STATUS_COLORS[item.status.color].badgeClass}>
								{item.status.label}
							</Badge>
						</li>
					))}
				</ul>
			</Card>
		</Link>
	)
}
