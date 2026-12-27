import { cn } from "cn"
import type { OrderDto, StatusDto } from "#/api/model"
import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "#/components/ui/accordion"
import { Badge } from "#/components/ui/badge"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select"
import {
	ORDER_PROGRESS_LABELS,
	STATUS_COLOR_CLASSES,
} from "#/utils/order-status"
import { OrderLineItem } from "../../logi/OrderLineItem"
import { Timeline } from "../../logi/Timeline"
import { Card } from "../../ui/card"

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
	const items = statuses.map(({ id, label }) => ({ value: id, label }))

	return (
		<AccordionItem value={order.id} className="shrink-0 not-last:border-b-0">
			<Card>
				<AccordionTrigger className="items-center gap-3 px-4 py-3 hover:no-underline">
					<span className="flex-1">
						<span className="block text-base font-semibold">
							הזמנה {order.id}
						</span>
						<span className="block font-normal text-muted-foreground">
							{order.createdBy.name} ·{" "}
							{order.createdAt.toLocaleDateString("he-IL")}
						</span>
					</span>
					<Badge variant="secondary">
						{ORDER_PROGRESS_LABELS[order.status]}
					</Badge>
				</AccordionTrigger>
				<AccordionContent className="border-t border-border pb-0">
					<ul>
						{order.orderItems.map((item) => (
							<li
								key={item.id}
								className="flex flex-col gap-3 border-b border-border px-4 py-3 last:border-b-0"
							>
								<div className="flex items-center justify-between gap-3">
									<OrderLineItem
										variant={item.variant}
										quantity={item.quantity}
									/>
									<Select
										items={items}
										value={item.status.id}
										disabled={disabled}
										onValueChange={(statusId) => {
											if (statusId !== null) onStatusChange(item.id, statusId)
										}}
									>
										<SelectTrigger
											aria-label="סטטוס"
											className={cn(
												"w-56 shrink-0",
												STATUS_COLOR_CLASSES[item.status.color],
											)}
										>
											{/* a deleted status is no longer among the options */}
											<SelectValue>{item.status.label}</SelectValue>
										</SelectTrigger>
										<SelectContent alignItemWithTrigger={false}>
											{items.map(({ value, label }) => (
												<SelectItem key={value} value={value}>
													{label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
								<Timeline item={item} />
							</li>
						))}
					</ul>
				</AccordionContent>
			</Card>
		</AccordionItem>
	)
}
