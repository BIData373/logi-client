import { cn } from "cn"
import type { OrderItemDto, StatusDto } from "#/api/model"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select"
import { STATUS_COLORS } from "#/utils/order-status"
import { OrderLineItem } from "../../logi/OrderLineItem"
import { Timeline } from "../../logi/Timeline"

interface AdminOrderItemProps {
	item: OrderItemDto
	statuses: StatusDto[]
	disabled: boolean
	onStatusChange(statusId: number): void
}

export function AdminOrderItem({
	item,
	statuses,
	disabled,
	onStatusChange,
}: AdminOrderItemProps) {
	const options = statuses.map(({ id, label }) => ({ value: id, label }))

	function handleValueChange(statusId: number | null) {
		if (statusId !== null) {
			onStatusChange(statusId)
		}
	}

	return (
		<li className="flex flex-col gap-3 border-b border-border px-4 py-3 last:border-b-0">
			<div className="flex items-center justify-between gap-3">
				<OrderLineItem variant={item.variant} quantity={item.quantity} />
				<Select
					items={options}
					value={item.status.id}
					disabled={disabled}
					onValueChange={handleValueChange}
				>
					<SelectTrigger
						aria-label="סטטוס"
						className={cn(
							"w-56 shrink-0",
							STATUS_COLORS[item.status.color].badgeClass,
						)}
					>
						{/* a deleted status is no longer among the options */}
						<SelectValue>{item.status.label}</SelectValue>
					</SelectTrigger>
					<SelectContent alignItemWithTrigger={false}>
						{options.map(({ value, label }) => (
							<SelectItem key={value} value={value}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
			<Timeline item={item} />
		</li>
	)
}
