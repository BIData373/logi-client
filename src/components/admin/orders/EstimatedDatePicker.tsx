import { useDisclosure } from "@mantine/hooks"
import { startOfToday } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { he } from "react-day-picker/locale"
import { useUpdateEstimatedDate } from "#/hooks/useUpdateEstimatedDate"
import { formatDate } from "#/utils/date-utils"
import { Button } from "../../ui/button"
import { Calendar } from "../../ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover"
import { getErrorMessage } from "../errors"

interface EstimatedDatePickerProps {
	orderId: number
	value?: Date
}

export function EstimatedDatePicker({
	orderId,
	value,
}: EstimatedDatePickerProps) {
	const [opened, handlers] = useDisclosure(false)
	const { updateEstimatedDate, isPending, error, reset } =
		useUpdateEstimatedDate()

	function handleOpenChange(open: boolean) {
		if (!open) {
			reset()
		}
		handlers.set(open)
	}

	function handleSelect(date?: Date) {
		if (date) {
			updateEstimatedDate(orderId, date, handlers.close)
		}
	}

	return (
		<Popover open={opened} onOpenChange={handleOpenChange}>
			<PopoverTrigger
				render={
					<Button
						variant="outline"
						className="w-40 justify-start font-normal"
						disabled={isPending}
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
					// flips the arrow keys too, which the page's direction doesn't
					dir="rtl"
					selected={value}
					defaultMonth={value}
					disabled={{ before: startOfToday() }}
					onSelect={handleSelect}
				/>
				{error && (
					<p className="px-3 pb-3 text-sm text-destructive-strong">
						{getErrorMessage(error)}
					</p>
				)}
			</PopoverContent>
		</Popover>
	)
}
