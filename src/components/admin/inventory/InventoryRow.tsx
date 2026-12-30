import { Trash2 } from "lucide-react"
import type { VariantDto } from "#/api/model"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"

interface InventoryRowProps {
	variant: VariantDto
	disabled: boolean
	onRemove(variantId: number): void
}

export function InventoryRow({
	variant,
	disabled,
	onRemove,
}: InventoryRowProps) {
	const imageUrl = variant.product.images[0]?.url

	return (
		<TableRow>
			<TableCell>
				<span className="flex size-12 items-center justify-center overflow-hidden rounded-sm bg-secondary">
					{imageUrl && (
						<img src={imageUrl} alt="" className="size-full object-cover" />
					)}
				</span>
			</TableCell>
			<TableCell className="font-medium">{variant.product.name}</TableCell>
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
