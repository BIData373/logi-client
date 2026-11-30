import { Check, ShoppingCartPlusIcon } from "lucide-react"
import useAddToCart from "#/hooks/useAddToCart"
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
	const { addToCart, isAdding } = useAddToCart()

	return (
		<Button
			size="lg"
			className="flex-1 transition-all"
			onClick={() => addToCart(variantId, quantity)}
			disabled={isAdding}
			cooldownMs={3000}
			cooldownContent={
				<>
					<Check />
					נוסף לסל בהצלחה!
				</>
			}
		>
			{isAdding ? <Spinner /> : <ShoppingCartPlusIcon />}
			הוסף לסל
		</Button>
	)
}
