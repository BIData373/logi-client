import { useState } from "react"
import { useGetProductById } from "#/api"
import type { CartItemDto } from "#/api/model"
import VariantSelector from "#/components/product/VariantSelector"
import { Button } from "#/components/ui/button"
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
} from "#/components/ui/drawer"
import { Spinner } from "#/components/ui/spinner"
import useCart from "#/hooks/useCart"

interface ChangeVariantDrawerProps {
	cartItem: CartItemDto
	open: boolean
	onOpenChange(open: boolean): void
}

export function ChangeVariantDrawer({
	cartItem,
	open,
	onOpenChange,
}: ChangeVariantDrawerProps) {
	const { changeCartItemVariant, isUpdating } = useCart()
	const [selectedId, setSelectedId] = useState(cartItem.variant.id)

	const { data: product, isLoading } = useGetProductById(
		{ id: cartItem.variant.product.id },
		{ query: { enabled: open } },
	)

	function handleOpenChange(nextOpen: boolean) {
		if (!nextOpen) {
			setSelectedId(cartItem.variant.id)
		}
		onOpenChange(nextOpen)
	}

	// NOTE: doesn't work yet the backend doesn't support changing variants (see useCart)
	function handleConfirm() {
		changeCartItemVariant(cartItem.id, selectedId)
		handleOpenChange(false)
	}

	return (
		<Drawer open={open} onOpenChange={handleOpenChange} showSwipeHandle>
			<DrawerContent>
				<DrawerHeader>
					<DrawerTitle>החלף דגם</DrawerTitle>
				</DrawerHeader>
				<div className="flex justify-center p-4">
					{isLoading || !product ? (
						<Spinner />
					) : (
						<VariantSelector
							variants={product.variants}
							selectedId={selectedId}
							onSelect={setSelectedId}
						/>
					)}
				</div>
				<DrawerFooter>
					<DrawerClose render={<Button variant="ghost" />}>ביטול</DrawerClose>
					<Button
						onClick={handleConfirm}
						disabled={isUpdating || selectedId === cartItem.variant.id}
					>
						אישור
					</Button>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	)
}
