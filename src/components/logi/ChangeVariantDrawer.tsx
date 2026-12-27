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
import { useAppSpace } from "#/hooks/useSpace"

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
	const { changeCartItemVariant, isUpdating, updateError, resetUpdateError } =
		useCart()
	const [selectedId, setSelectedId] = useState<number>()
	const { space } = useAppSpace()

	const { data: product, isError } = useGetProductById(
		{ id: cartItem.variant.product.id },
		{ spaceId: space.id },
		{ query: { enabled: open, retry: false } },
	)

	function handleOpenChange(nextOpen: boolean) {
		if (!nextOpen) {
			setSelectedId(undefined)
			resetUpdateError()
		}
		onOpenChange(nextOpen)
	}

	// NOTE: doesn't work yet the backend doesn't support changing variants (see useCart)
	async function handleConfirm() {
		if (selectedId === undefined) return
		try {
			await changeCartItemVariant(cartItem.id, selectedId)
		} catch {
			return
		}
		handleOpenChange(false)
	}

	function renderContent() {
		if (isError) {
			return (
				<p className="text-sm text-muted-foreground">
					המוצר לא נמצא במלאי של הסביבה
				</p>
			)
		}
		if (!product) {
			return <Spinner />
		}
		return (
			<VariantSelector
				variants={product.variants}
				selectedId={selectedId ?? cartItem.variant.id}
				onSelect={setSelectedId}
			/>
		)
	}

	return (
		<Drawer open={open} onOpenChange={handleOpenChange} showSwipeHandle>
			<DrawerContent>
				<DrawerHeader>
					<DrawerTitle>החלף דגם</DrawerTitle>
				</DrawerHeader>
				<div className="flex justify-center p-4">{renderContent()}</div>
				{updateError && (
					<p className="px-4 text-center text-destructive text-sm">
						שגיאה בהחלפת הדגם, נסה שוב
					</p>
				)}
				<DrawerFooter>
					<DrawerClose render={<Button variant="ghost" />}>ביטול</DrawerClose>
					<Button
						onClick={handleConfirm}
						disabled={
							isUpdating ||
							selectedId === undefined ||
							selectedId === cartItem.variant.id
						}
					>
						אישור
					</Button>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	)
}
