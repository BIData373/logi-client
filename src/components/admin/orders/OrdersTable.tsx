import type { OrderDto } from "#/api/model"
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
	onStatusChange(orderId: number, status: string): void
	onEstimatedDateChange(orderId: number, estimatedDate: Date): void
}

export function OrdersTable({
	orders,
	disabled,
	onStatusChange,
	onEstimatedDateChange,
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
							onStatusChange={onStatusChange}
							onEstimatedDateChange={onEstimatedDateChange}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
