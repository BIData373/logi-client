import { Check, Pencil, Trash2 } from "lucide-react"
import type { StatusDto } from "#/api/model"
import { ORDER_PROGRESS_LABELS, STATUS_COLORS } from "#/utils/order-status"
import { Badge } from "../../ui/badge"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"

interface StatusRowProps {
	status: StatusDto
	onEdit(status: StatusDto): void
	onDelete(status: StatusDto): void
}

export function StatusRow({ status, onEdit, onDelete }: StatusRowProps) {
	return (
		<TableRow>
			<TableCell>
				<Badge className={STATUS_COLORS[status.color].badgeClass}>
					{status.label}
				</Badge>
			</TableCell>
			<TableCell className="text-muted-foreground">
				{ORDER_PROGRESS_LABELS[status.progress]}
			</TableCell>
			<TableCell>
				{status.default && (
					<Check className="size-5 text-primary-strong" aria-label="כן" />
				)}
			</TableCell>
			<TableCell>
				<div className="flex justify-end gap-1">
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label="עריכה"
						onClick={() => onEdit(status)}
					>
						<Pencil />
					</Button>
					<Button
						variant="destructive-soft"
						size="icon-sm"
						aria-label="מחיקה"
						// there has to be a default status
						disabled={status.default}
						onClick={() => onDelete(status)}
					>
						<Trash2 />
					</Button>
				</div>
			</TableCell>
		</TableRow>
	)
}
