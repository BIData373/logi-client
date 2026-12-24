import { PackagePlus } from "lucide-react"
import type { ProductDto } from "#/api/model"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"

interface ProductRowProps {
	product: ProductDto
	onAddToInventory(product: ProductDto): void
}

export function ProductRow({
	product: { name, images, description },
	product,
	onAddToInventory,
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
				<div className="flex justify-end">
					<Button
						variant="outline"
						size="sm"
						onClick={() => onAddToInventory(product)}
					>
						<PackagePlus />
						הוספה למלאי שלי
					</Button>
				</div>
			</TableCell>
		</TableRow>
	)
}
