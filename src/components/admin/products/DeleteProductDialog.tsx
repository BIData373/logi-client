import { useQueryClient } from "@tanstack/react-query"
import { getGetAllProductsQueryKey, useDeleteProduct } from "#/api"
import type { ProductDto } from "#/api/model"
import { ConfirmDialog } from "../ConfirmDialog"
import { getErrorMessage } from "../errors"

interface DeleteProductDialogProps {
	product: ProductDto | null
	onClose(): void
}

export function DeleteProductDialog({
	product,
	onClose,
}: DeleteProductDialogProps) {
	const queryClient = useQueryClient()

	const deleteProduct = useDeleteProduct({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: getGetAllProductsQueryKey() })
				onClose()
			},
		},
	})

	function handleConfirm() {
		if (product) deleteProduct.mutate({ pathParams: { id: product.id } })
	}

	function handleOpenChange(open: boolean) {
		if (open) return
		onClose()
		deleteProduct.reset()
	}

	return (
		<ConfirmDialog
			open={product !== null}
			title="מחיקת מוצר"
			description={`האם למחוק את "${product?.name}"? פעולה זו אינה ניתנת לביטול.`}
			pending={deleteProduct.isPending}
			error={
				deleteProduct.error ? getErrorMessage(deleteProduct.error) : undefined
			}
			onConfirm={handleConfirm}
			onOpenChange={handleOpenChange}
		/>
	)
}
