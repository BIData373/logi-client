import type { VariantDto } from "#/api/model"
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { InventoryRow } from "./InventoryRow"

interface InventoryTableProps {
	variants: VariantDto[]
	disabled: boolean
	onRemove(variantId: number): void
}

export function InventoryTable({
	variants,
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
					{variants.map((variant) => (
						<InventoryRow
							key={variant.id}
							variant={variant}
							disabled={disabled}
							onRemove={onRemove}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
