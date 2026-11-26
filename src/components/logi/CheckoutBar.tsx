import { cn } from "cn"
import { useState } from "react"
import { Button } from "#/components/ui/button"
import AddToCartButton from "./AddToCartButton"
import { QuantityStepper } from "./QuantityStepper"

interface AddCheckoutBarProps {
	variant: "add"
	variantId: number
}

interface SummaryCheckoutBarProps {
	variant: "summary"
	count: number
	countLabel?: string
	onAction(): void
}

type CheckoutBarProps = { className?: string } & (
	| AddCheckoutBarProps
	| SummaryCheckoutBarProps
)

export function CheckoutBar(props: CheckoutBarProps) {
	const [quantity, setQuantity] = useState(1)

	return (
		<div
			className={cn(
				"flex w-full shrink-0 items-center gap-4 border-t border-border bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-bar",
				props.className,
			)}
		>
			{props.variant === "add" ? (
				<>
					<AddToCartButton variantId={props.variantId} quantity={quantity} />
					<QuantityStepper
						max={10}
						value={quantity}
						onValueChange={(newQuantity) => setQuantity(newQuantity)}
					/>
				</>
			) : (
				<>
					<div className="flex flex-col">
						<span className="text-sm leading-5 text-muted-foreground">
							{props.countLabel ?? "כמות מוצרים"}
						</span>
						<strong className="text-lg leading-[26px] font-semibold tabular-nums">
							{props.count}
						</strong>
					</div>
					<Button size="lg" className="flex-1" onClick={props.onAction}>
						בצע הזמנה
					</Button>
				</>
			)}
		</div>
	)
}
