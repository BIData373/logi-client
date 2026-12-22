import type { OrderDto } from "#/api/model"
import { formatDate } from "#/utils/date-utils"
import { isFinalStatus, type OrderStatusOption } from "#/utils/order-status"
import { TableCell, TableRow } from "../../ui/table"
import { EstimatedDatePicker } from "./EstimatedDatePicker"
import { OrderStatusSelect } from "./OrderStatusSelect"

interface OrderRowProps {
	order: OrderDto
	disabled?: boolean
	onStatusChange(status: OrderStatusOption): void
}

export function OrderRow({
	order: { id, orderItems, createdAt, estimatedDate, status },
	disabled,
	onStatusChange,
}: OrderRowProps) {
	return (
		<TableRow>
			<TableCell className="font-medium tabular-nums">#{id}</TableCell>
			<TableCell className="tabular-nums">{orderItems.length}</TableCell>
			<TableCell className="tabular-nums">{formatDate(createdAt)}</TableCell>
			<TableCell>
				<EstimatedDatePicker
					orderId={id}
					value={estimatedDate}
					disabled={disabled || isFinalStatus(status)}
				/>
			</TableCell>
			<TableCell>
				<OrderStatusSelect
					value={status}
					disabled={disabled}
					onChange={onStatusChange}
				/>
			</TableCell>
		</TableRow>
	)
}
