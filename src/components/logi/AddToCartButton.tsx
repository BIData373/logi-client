import { Check, ShoppingCartPlusIcon, X } from "lucide-react"
import useCart from "#/hooks/useCart"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"
import { useState } from "react"

interface AddToCartButtonProps {
	variantId: number
	quantity: number
}

export default function AddToCartButton({
	variantId,
	quantity,
}: AddToCartButtonProps) {
	const { addToCart, isAdding } = useCart()
	const [isError, setIsError] = useState(false)

	function handleAddToCart() {
		try {
			addToCart(variantId, quantity)
		} catch (_e) {
			setIsError(true)
		}
	}

	function handleResetErrorState() {
		setIsError(false)
	}

	return (
		<Button
			size="lg"
			className="flex-1 transition-all"
			onClick={handleAddToCart}
			disabled={isAdding}
			cooldownMs={3000}
			onCooldownEnd={handleResetErrorState}
			cooldownContent={
				isError ? (
					<>
						<X />
						זה לא עבד
					</>
				) : (
					<>
						<Check />
						נוסף לסל בהצלחה!
					</>
				)
			}
		>
			{isAdding ? <Spinner /> : <ShoppingCartPlusIcon />}
			הוסף לסל
		</Button>
	)
}
