import { useState } from "react"
import { useGetProductById } from "#/api"
import type { ProductDto, SpaceDto } from "#/api/model"
import { useSpaceInventory } from "#/hooks/useSpaceInventory"
import { Button } from "../../ui/button"
import {
	Dialog,
	DialogBody,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../ui/select"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"

interface AddToInventoryDialogProps {
	product: ProductDto
	space: SpaceDto
	onClose(): void
}

export function AddToInventoryDialog({
	product,
	space,
	onClose,
}: AddToInventoryDialogProps) {
	const { data: productWithVariants, isLoading } = useGetProductById({
		id: product.id,
	})
	const {
		inventory,
		variantIds,
		isLoading: isInventoryLoading,
		isPending,
		loadError,
		updateError,
		addVariant,
	} = useSpaceInventory(space)
	const error = loadError ?? updateError
	const [variantId, setVariantId] = useState<number | null>(null)

	const variants = productWithVariants?.variants ?? []
	const items = variants.map(({ id, name, sku }) => ({
		value: id,
		label: variantIds.includes(id)
			? `${name} (${sku}) - כבר במלאי`
			: `${name} (${sku})`,
	}))

	function handleConfirm() {
		if (variantId === null) {
			return
		}
		addVariant(variantId, onClose)
	}

	function handleOpenChange(open: boolean) {
		if (!open) {
			onClose()
		}
	}

	function renderBody() {
		if (isLoading || isInventoryLoading) {
			return (
				<div className="flex justify-center p-6">
					<Spinner className="size-6" />
				</div>
			)
		}
		if (variants.length === 0) {
			return (
				<p className="text-sm text-muted-foreground">
					למוצר הזה אין סוגים להוספה
				</p>
			)
		}
		return (
			<Select items={items} value={variantId} onValueChange={setVariantId}>
				<SelectTrigger aria-label="סוג" className="h-10 w-full rounded-md">
					<SelectValue placeholder="בחירת סוג" />
				</SelectTrigger>
				<SelectContent className="p-1">
					{items.map(({ value, label }) => (
						<SelectItem
							key={value}
							value={value}
							disabled={variantIds.includes(value)}
						>
							{label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		)
	}

	return (
		<Dialog open onOpenChange={handleOpenChange}>
			<DialogContent className="max-w-md">
				<DialogHeader className="border-b-0 pb-0">
					<DialogTitle>הוספה למלאי</DialogTitle>
					<DialogDescription>
						איזה סוג של "{product.name}" להוסיף למלאי של {space.name}?
					</DialogDescription>
				</DialogHeader>
				<DialogBody className="flex flex-col gap-3">
					{renderBody()}
					{error && (
						<p className="text-sm text-destructive-strong">
							{getErrorMessage(error)}
						</p>
					)}
				</DialogBody>
				<DialogFooter className="border-t-0 pt-0">
					<Button variant="outline" onClick={onClose}>
						ביטול
					</Button>
					<Button
						disabled={variantId === null || !inventory || isPending}
						onClick={handleConfirm}
					>
						הוספה
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
