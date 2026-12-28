import type { ProductDto } from "#/api/model"
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { ProductRow } from "./ProductRow"

interface ProductsTableProps {
	products: ProductDto[]
	onAddToInventory(product: ProductDto): void
	onEdit(product: ProductDto): void
	onDelete(product: ProductDto): void
}

export function ProductsTable({
	products,
	onAddToInventory,
	onEdit,
	onDelete,
}: ProductsTableProps) {
	return (
		<div className="min-h-0 flex-1 overflow-y-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="w-20">תמונה</TableHead>
						<TableHead>שם</TableHead>
						<TableHead>תיאור</TableHead>
						<TableHead className="w-64" />
					</TableRow>
				</TableHeader>
				<TableBody>
					{products.map((product) => (
						<ProductRow
							key={product.id}
							product={product}
							onAddToInventory={onAddToInventory}
							onEdit={onEdit}
							onDelete={onDelete}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
