import { startOfToday } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"
import { he } from "react-day-picker/locale"
import { formatDate } from "#/utils/date-utils"
import { Button } from "../../ui/button"
import { Calendar } from "../../ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover"

interface EstimatedDatePickerProps {
	/** The server returns null until a date has been set. */
	value: Date | null
	disabled?: boolean
	onChange(date: Date): void
}

export function EstimatedDatePicker({
	value,
	disabled,
	onChange,
}: EstimatedDatePickerProps) {
	const [open, setOpen] = useState(false)

	function handleSelect(date: Date | undefined) {
		if (!date) return
		onChange(date)
		setOpen(false)
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				render={
					<Button
						variant="outline"
						className="w-40 justify-start font-normal"
						disabled={disabled}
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
					dir="rtl"
					selected={value ?? undefined}
					defaultMonth={value ?? undefined}
					disabled={{ before: startOfToday() }}
					onSelect={handleSelect}
				/>
			</PopoverContent>
		</Popover>
	)
}
