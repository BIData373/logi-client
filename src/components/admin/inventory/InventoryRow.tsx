import { Trash2 } from "lucide-react"
import type { VariantDto } from "#/api/model"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"

export interface InventoryItem {
	variant: VariantDto
	productName: string
	imageUrl?: string
}

interface InventoryRowProps {
	item: InventoryItem
	disabled: boolean
	onRemove(variantId: number): void
}

export function InventoryRow({
	item: { variant, productName, imageUrl },
	disabled,
	onRemove,
}: InventoryRowProps) {
	return (
		<TableRow>
			<TableCell>
				<span className="flex size-12 items-center justify-center overflow-hidden rounded-sm bg-secondary">
					{imageUrl && (
						<img src={imageUrl} alt="" className="size-full object-cover" />
					)}
				</span>
			</TableCell>
			<TableCell className="font-medium">{productName || "…"}</TableCell>
			<TableCell>{variant.name}</TableCell>
			<TableCell className="max-w-md truncate text-muted-foreground">
				{variant.description}
			</TableCell>
			<TableCell className="text-muted-foreground" dir="ltr">
				{variant.sku}
			</TableCell>
			<TableCell>
				<div className="flex justify-end">
					<Button
						variant="destructive-soft"
						size="icon-sm"
						aria-label="הסרה מהמלאי"
						title="הסרה מהמלאי"
						disabled={disabled}
						onClick={() => onRemove(variant.id)}
					>
						<Trash2 />
					</Button>
				</div>
			</TableCell>
		</TableRow>
	)
}
