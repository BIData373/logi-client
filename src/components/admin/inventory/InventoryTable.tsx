import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { type InventoryItem, InventoryRow } from "./InventoryRow"

interface InventoryTableProps {
	items: InventoryItem[]
	disabled: boolean
	onRemove(variantId: number): void
}

export function InventoryTable({
	items,
	disabled,
	onRemove,
}: InventoryTableProps) {
	return (
		<div className="min-h-0 flex-1 overflow-y-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="w-20">תמונה</TableHead>
						<TableHead>מוצר</TableHead>
						<TableHead>סוג</TableHead>
						<TableHead>תיאור</TableHead>
						<TableHead>מק"ט</TableHead>
						<TableHead className="w-16" />
					</TableRow>
				</TableHeader>
				<TableBody>
					{items.map((item) => (
						<InventoryRow
							key={item.variant.id}
							item={item}
							disabled={disabled}
							onRemove={onRemove}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
