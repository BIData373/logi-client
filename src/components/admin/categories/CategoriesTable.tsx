import type { CategoryWithImageDto } from "#/api/model"
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { CategoryRow } from "./CategoryRow"

interface CategoriesTableProps {
	categories: CategoryWithImageDto[]
	onEdit(category: CategoryWithImageDto): void
	onDelete(category: CategoryWithImageDto): void
}

export function CategoriesTable({
	categories,
	onEdit,
	onDelete,
}: CategoriesTableProps) {
	return (
		<div className="min-h-0 flex-1 overflow-y-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="w-20">תמונה</TableHead>
						<TableHead>שם</TableHead>
						<TableHead>Slug</TableHead>
						<TableHead className="w-28" />
					</TableRow>
				</TableHeader>
				<TableBody>
					{categories.map((category) => (
						<CategoryRow
							key={category.id}
							category={category}
							onEdit={onEdit}
							onDelete={onDelete}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
