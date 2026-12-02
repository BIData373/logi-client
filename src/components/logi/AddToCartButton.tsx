import { Check, ShoppingCartPlusIcon, X } from "lucide-react"
import useCart from "#/hooks/useCart"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

interface AddToCartButtonProps {
	variantId: number
	quantity: number
}

export default function AddToCartButton({
	variantId,
	quantity,
}: AddToCartButtonProps) {
	const { addToCart, isAdding, addError, resetAddError } = useCart()

	function handleAddToCart() {
		addToCart(variantId, quantity)
	}

	return (
		<Button
			size="lg"
			className="flex-1 transition-all"
			onClick={handleAddToCart}
			disabled={isAdding}
			cooldownMs={3000}
			onCooldownEnd={resetAddError}
			cooldownContent={
				isAdding ? (
					<Spinner />
				) : addError ? (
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
