import { useDisclosure } from "@mantine/hooks"
import { cn } from "cn"
import { Repeat, Trash2 } from "lucide-react"
import type { CartItemDto } from "#/api/model"
import { Button } from "#/components/ui/button"
import { Card } from "#/components/ui/card"
import { Separator } from "#/components/ui/separator"
import useCart from "#/hooks/useCart"
import { ChangeVariantDrawer } from "./ChangeVariantDrawer"
import { OrderLineItem } from "./OrderLineItem"
import { QuantityStepper } from "./QuantityStepper"

interface CartItemProps {
	cartItem: CartItemDto
	onVariantChange?(label: string, value: string): void
	onReplaceVariant?(): void
	className?: string
}

export function CartItem({ cartItem, className }: CartItemProps) {
	const { changeCartItemQuantity, deleteCartItem } = useCart()
	const [variantDrawerOpened, variantDrawerHandlers] = useDisclosure(false)

	function handleDelete() {
		deleteCartItem(cartItem.id)
	}

	function handleChangeVariant() {
		variantDrawerHandlers.open()
	}

	function handleChangeQuantity(quantity: number) {
		changeCartItemQuantity(cartItem.id, quantity)
	}

	return (
		<Card className={cn(className)}>
			<OrderLineItem variant={cartItem.variant} />
			<Separator />
			<div className="flex items-center justify-between p-4">
				<div className="flex items-center gap-2">
					<Button variant="link-destructive" onClick={handleDelete}>
						<Trash2 />
						הסר
					</Button>
					<Button variant="ghost" onClick={handleChangeVariant}>
						<Repeat />
						החלף דגם
					</Button>
				</div>
				<QuantityStepper
					value={cartItem.quantity}
					onValueChange={handleChangeQuantity}
				/>
			</div>
			<ChangeVariantDrawer
				cartItem={cartItem}
				open={variantDrawerOpened}
				onOpenChange={variantDrawerHandlers.set}
			/>
		</Card>
	)
}
