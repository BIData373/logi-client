import { useDeleteStatus } from "#/api"
import type { StatusDto } from "#/api/model"
import { useInvalidateStatuses } from "#/hooks/useInvalidateStatuses"
import { ConfirmDialog } from "../ConfirmDialog"
import { getErrorMessage } from "../errors"

interface DeleteStatusDialogProps {
	status: StatusDto
	onClose(): void
}

export function DeleteStatusDialog({
	status,
	onClose,
}: DeleteStatusDialogProps) {
	const invalidateStatuses = useInvalidateStatuses()

	const deleteStatus = useDeleteStatus({
		mutation: {
			onSuccess: () => {
				invalidateStatuses()
				onClose()
			},
		},
	})

	function handleConfirm() {
		deleteStatus.mutate({ pathParams: { id: status.id } })
	}

	function handleOpenChange(open: boolean) {
		if (!open) {
			onClose()
		}
	}

	return (
		<ConfirmDialog
			open
			title="מחיקת סטטוס"
			description={`האם למחוק את "${status.label}"? פריטים שכבר נמצאים בו יישארו בו.`}
			pending={deleteStatus.isPending}
			error={
				deleteStatus.error ? getErrorMessage(deleteStatus.error) : undefined
			}
			onConfirm={handleConfirm}
			onOpenChange={handleOpenChange}
		/>
	)
}
