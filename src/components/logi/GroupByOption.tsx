import { cn } from "cn"
import { Check } from "lucide-react"
import type { GroupByConfig } from "#/utils/order-grouping"

interface GroupByButtonProps {
	config: GroupByConfig
	isSelected?: boolean
	onClick?(): void
}

export default function GroupByButton({
	config,
	isSelected,
	onClick,
}: GroupByButtonProps) {
	const { icon: Icon, label } = config

	return (
		<button
			type="button"
			aria-pressed={isSelected}
			onClick={onClick}
			className={cn(
				"flex h-12 shrink-0 items-center gap-3 rounded-md px-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-ring",
				isSelected && "bg-accent font-medium",
			)}
		>
			<Icon className="size-[22px] text-muted-foreground" strokeWidth={1.75} />
			{label}
			{isSelected && (
				<Check className="ms-auto size-5 text-primary-strong" strokeWidth={2} />
			)}
		</button>
	)
}
