import { useGetProductById } from "#/api"
import { Spinner } from "../../ui/spinner"
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import { ProductForm } from "./ProductForm"

interface ProductDialogProps {
	open: boolean
	/** Undefined means creating a new product. */
	productId?: number
	onOpenChange(open: boolean): void
}

export function ProductDialog({
	open,
	productId,
	onOpenChange,
}: ProductDialogProps) {
	const isEdit = productId !== undefined
	const { data: product, isLoading } = useGetProductById(
		{ id: productId ?? 0 },
		{ query: { enabled: open && isEdit, gcTime: 0 } },
	)

	const ready = !isEdit || (product && !isLoading)

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-3xl">
				{ready ? (
					<ProductForm product={product} onDone={() => onOpenChange(false)} />
				) : (
					<>
						<DialogHeader>
							<DialogTitle>עריכת מוצר</DialogTitle>
						</DialogHeader>
						<div className="flex justify-center p-12">
							<Spinner className="size-6" />
						</div>
					</>
				)}
			</DialogContent>
		</Dialog>
	)
}
