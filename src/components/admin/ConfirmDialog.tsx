import { Button } from "../ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../ui/dialog"

interface ConfirmDialogProps {
	open: boolean
	title: string
	description: string
	confirmLabel?: string
	pending?: boolean
	error?: string
	onConfirm(): void
	onOpenChange(open: boolean): void
}

export function ConfirmDialog({
	open,
	title,
	description,
	confirmLabel = "מחיקה",
	pending,
	error,
	onConfirm,
	onOpenChange,
}: ConfirmDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-md" showCloseButton={false}>
				<DialogHeader className="pe-5">
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
					{error && <p className="text-sm text-destructive-strong">{error}</p>}
				</DialogHeader>
				<DialogFooter>
					<Button variant="ghost" onClick={() => onOpenChange(false)}>
						ביטול
					</Button>
					<Button variant="destructive" disabled={pending} onClick={onConfirm}>
						{confirmLabel}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
