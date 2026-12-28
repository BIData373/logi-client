import { useGetProductById } from "#/api"
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import { Spinner } from "../../ui/spinner"
import { ProductForm } from "./ProductForm"

interface ProductDialogProps {
	/** Undefined means creating a new product. */
	productId?: number
	onClose(): void
}

export function ProductDialog({ productId, onClose }: ProductDialogProps) {
	const isEdit = productId !== undefined
	const { data: product, isLoading } = useGetProductById(
		{ id: productId ?? 0 },
		undefined,
		{ query: { enabled: isEdit } },
	)

	const ready = !isEdit || (product && !isLoading)

	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-w-3xl">
				{ready ? (
					<ProductForm product={product} onDone={onClose} />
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
