import { Check, Pencil, Trash2 } from "lucide-react"
import type { StatusDto } from "#/api/model"
import { STATUS_COLOR_CLASSES } from "#/utils/order-status"
import { Badge } from "../../ui/badge"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"
import { PROGRESS_ITEMS } from "./status-labels"

interface StatusRowProps {
	status: StatusDto
	onEdit(status: StatusDto): void
	onDelete(status: StatusDto): void
}

export function StatusRow({ status, onEdit, onDelete }: StatusRowProps) {
	return (
		<TableRow>
			<TableCell>
				<Badge className={STATUS_COLOR_CLASSES[status.color]}>
					{status.label}
				</Badge>
			</TableCell>
			<TableCell className="text-muted-foreground">
				{PROGRESS_ITEMS.find(({ value }) => value === status.progress)?.label}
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
