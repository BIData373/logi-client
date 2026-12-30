import type { StatusDto } from "#/api/model"
import { Dialog, DialogContent } from "../../ui/dialog"
import { StatusForm } from "./StatusForm"

interface StatusDialogProps {
	/** Undefined means creating a new status. */
	status?: StatusDto
	onClose(): void
}

export function StatusDialog({ status, onClose }: StatusDialogProps) {
	function handleOpenChange(open: boolean) {
		if (!open) {
			onClose()
		}
	}

	return (
		<Dialog open onOpenChange={handleOpenChange}>
			<DialogContent className="max-w-md">
				<StatusForm status={status} onDone={onClose} />
			</DialogContent>
		</Dialog>
	)
}
