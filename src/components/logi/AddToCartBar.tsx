import { useState } from "react"
import AddToCartButton from "./AddToCartButton"
import { CheckoutBar } from "./CheckoutBar"
import { QuantityStepper } from "./QuantityStepper"

interface AddToCartBarProps {
	variantId: number
	className?: string
}

export function AddToCartBar({ variantId, className }: AddToCartBarProps) {
	const [quantity, setQuantity] = useState(1)

	return (
		<CheckoutBar className={className}>
			<AddToCartButton variantId={variantId} quantity={quantity} />
			<QuantityStepper
				max={10}
				value={quantity}
				onValueChange={(newQuantity) => setQuantity(newQuantity)}
			/>
		</CheckoutBar>
	)
}
