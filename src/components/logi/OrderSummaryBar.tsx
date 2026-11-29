import { Button } from "#/components/ui/button"
import { CheckoutBar } from "./CheckoutBar"

interface OrderSummaryBarProps {
	count: number
	countLabel?: string
	onAction(): void
	className?: string
}

export function OrderSummaryBar({
	count,
	countLabel = "כמות מוצרים",
	onAction,
	className,
}: OrderSummaryBarProps) {
	return (
		<CheckoutBar className={className}>
			<div className="flex flex-col">
				<span className="text-sm leading-5 text-muted-foreground">
					{countLabel}
				</span>
				<strong className="text-lg leading-[26px] font-semibold tabular-nums">
					{count}
				</strong>
			</div>
			<Button size="lg" className="flex-1" onClick={onAction}>
				בצע הזמנה
			</Button>
		</CheckoutBar>
	)
}
