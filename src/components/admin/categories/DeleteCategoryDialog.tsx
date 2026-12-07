import { useQueryClient } from "@tanstack/react-query"
import { getGetAllCategoriesQueryKey, useDeleteCategory } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { ConfirmDialog } from "../ConfirmDialog"
import { getErrorMessage } from "../errors"

interface DeleteCategoryDialogProps {
	category: CategoryWithImageDto | null
	onClose(): void
}

export function DeleteCategoryDialog({
	category,
	onClose,
}: DeleteCategoryDialogProps) {
	const queryClient = useQueryClient()

	const deleteCategory = useDeleteCategory({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetAllCategoriesQueryKey(),
				})
				onClose()
			},
		},
	})

	function handleConfirm() {
		if (category) deleteCategory.mutate({ pathParams: { id: category.id } })
	}

	function handleOpenChange(open: boolean) {
		if (open) return
		onClose()
		deleteCategory.reset()
	}

	return (
		<ConfirmDialog
			open={category !== null}
			title="מחיקת קטגוריה"
			description={`האם למחוק את "${category?.name}"?`}
			pending={deleteCategory.isPending}
			error={
				deleteCategory.error ? getErrorMessage(deleteCategory.error) : undefined
			}
			onConfirm={handleConfirm}
			onOpenChange={handleOpenChange}
		/>
	)
}
