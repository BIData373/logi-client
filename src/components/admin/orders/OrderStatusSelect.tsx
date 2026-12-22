import {
	isOrderStatusOption,
	ORDER_STATUS_OPTIONS,
	type OrderStatusOption,
} from "#/utils/order-status"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../ui/select"

interface OrderStatusSelectProps {
	value: string
	disabled?: boolean
	onChange(status: OrderStatusOption): void
}

export function OrderStatusSelect({
	value,
	disabled,
	onChange,
}: OrderStatusSelectProps) {
	function handleValueChange(status: unknown) {
		if (isOrderStatusOption(status)) {
			onChange(status)
		}
	}

	return (
		<Select value={value} disabled={disabled} onValueChange={handleValueChange}>
			<SelectTrigger className="w-56" aria-label="סטטוס">
				<SelectValue placeholder="בחר סטטוס" />
			</SelectTrigger>
			<SelectContent alignItemWithTrigger={false}>
				{ORDER_STATUS_OPTIONS.map((status) => (
					<SelectItem key={status} value={status}>
						{status}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
