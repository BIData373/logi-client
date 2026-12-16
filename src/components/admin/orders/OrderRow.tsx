import type { OrderDto } from "#/api/model"
import { formatDate } from "#/utils/date-utils"
import { isFinalStatus } from "#/utils/order-status"
import { TableCell, TableRow } from "../../ui/table"
import { EstimatedDatePicker } from "./EstimatedDatePicker"
import { OrderStatusSelect } from "./OrderStatusSelect"

interface OrderRowProps {
	order: OrderDto
	disabled?: boolean
	onStatusChange(orderId: number, status: string): void
	onEstimatedDateChange(orderId: number, estimatedDate: Date): void
}

export function OrderRow({
	order,
	disabled,
	onStatusChange,
	onEstimatedDateChange,
}: OrderRowProps) {
	return (
		<TableRow>
			<TableCell className="font-medium tabular-nums">#{order.id}</TableCell>
			<TableCell className="tabular-nums">{order.orderItems.length}</TableCell>
			<TableCell className="tabular-nums">
				{formatDate(order.createdAt)}
			</TableCell>
			<TableCell>
				<EstimatedDatePicker
					value={order.estimatedDate}
					disabled={disabled || isFinalStatus(order.status)}
					onChange={(date) => onEstimatedDateChange(order.id, date)}
				/>
			</TableCell>
			<TableCell>
				<OrderStatusSelect
					value={order.status}
					disabled={disabled}
					onChange={(status) => onStatusChange(order.id, status)}
				/>
			</TableCell>
		</TableRow>
	)
}
