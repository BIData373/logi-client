import type { StatusDto } from "#/api/model"
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { StatusRow } from "./StatusRow"

interface StatusesTableProps {
	statuses: StatusDto[]
	onEdit(status: StatusDto): void
	onDelete(status: StatusDto): void
}

export function StatusesTable({
	statuses,
	onEdit,
	onDelete,
}: StatusesTableProps) {
	return (
		<div className="min-h-0 flex-1 overflow-y-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>סטטוס</TableHead>
						<TableHead>משמעות</TableHead>
						<TableHead>ברירת מחדל</TableHead>
						<TableHead className="w-28" />
					</TableRow>
				</TableHeader>
				<TableBody>
					{statuses.map((status) => (
						<StatusRow
							key={status.id}
							status={status}
							onEdit={onEdit}
							onDelete={onDelete}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
