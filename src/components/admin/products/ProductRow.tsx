import { Pencil, Trash2 } from "lucide-react"
import type { ProductDto } from "#/api/model"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"

interface ProductRowProps {
	product: ProductDto
	onEdit(product: ProductDto): void
	onDelete(product: ProductDto): void
}

export function ProductRow({
	product: { name, images, description },
	product,
	onEdit,
	onDelete,
}: ProductRowProps) {
	const thumbnail = images[0]

	return (
		<TableRow>
			<TableCell>
				<span className="flex size-12 items-center justify-center overflow-hidden rounded-sm bg-secondary">
					{thumbnail && (
						<img
							src={thumbnail.url}
							alt=""
							className="size-full object-cover"
						/>
					)}
				</span>
			</TableCell>
			<TableCell className="font-medium">{name}</TableCell>
			<TableCell className="max-w-md truncate text-muted-foreground">
				{description}
			</TableCell>
			<TableCell>
				<div className="flex justify-end gap-1">
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label="עריכה"
						onClick={() => onEdit(product)}
					>
						<Pencil />
					</Button>
					<Button
						variant="destructive-soft"
						size="icon-sm"
						aria-label="מחיקה"
						onClick={() => onDelete(product)}
					>
						<Trash2 />
					</Button>
				</div>
			</TableCell>
		</TableRow>
	)
}
