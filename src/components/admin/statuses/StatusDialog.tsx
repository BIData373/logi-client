import type { StatusDto } from "#/api/model"
import { Dialog, DialogContent } from "../../ui/dialog"
import { StatusForm } from "./StatusForm"

interface StatusDialogProps {
	/** Undefined means creating a new status. */
	status?: StatusDto
	onClose(): void
}

export function StatusDialog({ status, onClose }: StatusDialogProps) {
	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-w-md">
				<StatusForm status={status} onDone={onClose} />
			</DialogContent>
		</Dialog>
	)
}
