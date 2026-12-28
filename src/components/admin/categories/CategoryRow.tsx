import { Pencil, Trash2 } from "lucide-react"
import type { CategoryWithImageDto } from "#/api/model"
import { isBi } from "#/utils/env-utils"
import { Button } from "../../ui/button"
import { TableCell, TableRow } from "../../ui/table"

interface CategoryRowProps {
	category: CategoryWithImageDto
	onEdit(category: CategoryWithImageDto): void
	onDelete(category: CategoryWithImageDto): void
}

export function CategoryRow({ category, onEdit, onDelete }: CategoryRowProps) {
	return (
		<TableRow>
			<TableCell>
				<span className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-secondary">
					{category.image && (
						<img
							src={category.image.url}
							alt=""
							className="size-full object-cover"
						/>
					)}
				</span>
			</TableCell>
			<TableCell className="font-medium">{category.name}</TableCell>
			<TableCell className="text-muted-foreground" dir="ltr">
				<span className="block text-end">{category.slug}</span>
			</TableCell>
			<TableCell>
				{isBi() && (
					<div className="flex justify-end gap-1">
						<Button
							variant="ghost"
							size="icon-sm"
							aria-label="עריכה"
							onClick={() => onEdit(category)}
						>
							<Pencil />
						</Button>
						<Button
							variant="destructive-soft"
							size="icon-sm"
							aria-label="מחיקה"
							onClick={() => onDelete(category)}
						>
							<Trash2 />
						</Button>
					</div>
				)}
			</TableCell>
		</TableRow>
	)
}
