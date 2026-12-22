import type { OrderDto } from "#/api/model"
import type { OrderStatusOption } from "#/utils/order-status"
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { OrderRow } from "./OrderRow"

interface OrdersTableProps {
	orders: OrderDto[]
	disabled?: boolean
	onStatusChange(orderId: number, status: OrderStatusOption): void
}

export function OrdersTable({
	orders,
	disabled,
	onStatusChange,
}: OrdersTableProps) {
	return (
		<div className="min-h-0 flex-1 overflow-y-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="w-24">הזמנה</TableHead>
						<TableHead className="w-24">פריטים</TableHead>
						<TableHead className="w-36">תאריך הזמנה</TableHead>
						<TableHead className="w-52">תאריך אספקה משוער</TableHead>
						<TableHead>סטטוס</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{orders.map((order) => (
						<OrderRow
							key={order.id}
							order={order}
							disabled={disabled}
							onStatusChange={(status) => onStatusChange(order.id, status)}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
