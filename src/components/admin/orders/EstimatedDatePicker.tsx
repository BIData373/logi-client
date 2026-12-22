import { startOfToday } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"
import { he } from "react-day-picker/locale"
import { useOrderUpdate } from "#/hooks/useOrderUpdate"
import { formatDate } from "#/utils/date-utils"
import { Button } from "../../ui/button"
import { Calendar } from "../../ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover"
import { getErrorMessage } from "../errors"

interface EstimatedDatePickerProps {
	orderId: number
	value?: Date
	disabled?: boolean
}

export function EstimatedDatePicker({
	orderId,
	value,
	disabled,
}: EstimatedDatePickerProps) {
	const [open, setOpen] = useState(false)
	const { updateEstimatedDate, isPending, error, reset } = useOrderUpdate()

	function handleOpenChange(nextOpen: boolean) {
		if (!nextOpen) {
			reset()
		}
		setOpen(nextOpen)
	}

	async function handleSelect(date?: Date) {
		if (!date) {
			return
		}
		try {
			await updateEstimatedDate(orderId, date)
		} catch {
			return
		}
		setOpen(false)
	}

	return (
		<Popover open={open} onOpenChange={handleOpenChange}>
			<PopoverTrigger
				render={
					<Button
						variant="outline"
						className="w-40 justify-start font-normal"
						disabled={disabled || isPending}
					/>
				}
			>
				<CalendarIcon />
				{value ? formatDate(value) : "בחר תאריך"}
			</PopoverTrigger>
			<PopoverContent className="w-auto p-0" align="start">
				<Calendar
					mode="single"
					locale={he}
					// keyboard navigation
					dir="rtl"
					selected={value}
					defaultMonth={value}
					disabled={{ before: startOfToday() }}
					onSelect={handleSelect}
				/>
				{error && (
					<p className="px-3 pb-3 text-destructive-strong text-sm">
						{getErrorMessage(error)}
					</p>
				)}
			</PopoverContent>
		</Popover>
	)
}
