import { cn } from "cn"
import type { StatusColor } from "#/api/model"
import { STATUS_COLORS } from "#/utils/order-status"

interface ColorDotProps {
	color: StatusColor
}

export function ColorDot({ color }: ColorDotProps) {
	return (
		<span
			className={cn(
				"size-3 shrink-0 rounded-full",
				STATUS_COLORS[color].dotClass,
			)}
		/>
	)
}
