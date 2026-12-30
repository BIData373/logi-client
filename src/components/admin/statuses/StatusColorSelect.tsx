import type { StatusColor } from "#/api/model"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../ui/select"
import { ColorDot } from "./ColorDot"
import { COLOR_ITEMS } from "./status-options"

interface StatusColorSelectProps {
	value: StatusColor
	onChange(color: StatusColor | null): void
}

export function StatusColorSelect({ value, onChange }: StatusColorSelectProps) {
	return (
		<Select items={COLOR_ITEMS} value={value} onValueChange={onChange}>
			<SelectTrigger aria-label="צבע" className="h-10 w-full">
				<ColorDot color={value} />
				<SelectValue />
			</SelectTrigger>
			<SelectContent alignItemWithTrigger={false}>
				{COLOR_ITEMS.map((item) => (
					<SelectItem key={item.value} value={item.value}>
						<ColorDot color={item.value} />
						{item.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
