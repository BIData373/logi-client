import type { IFuseOptions } from "fuse.js"
import { useMemo, useState } from "react"
import type { InventoryDto } from "#/api/model"
import { useFuse } from "#/hooks/useFuse"
import { useProductsByVariant } from "#/hooks/useProductsByVariant"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { SearchBar } from "../../logi/SearchBar"
import { Card } from "../../ui/card"
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { type InventoryItem, InventoryRow } from "./InventoryRow"

const FUSE_OPTIONS = {
	keys: ["productName", "variant.name", "variant.description", "variant.sku"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<InventoryItem>

interface InventoryVariantsProps {
	inventory: InventoryDto
	disabled: boolean
	onRemove(variantId: number): void
}

export function InventoryVariants({
	inventory,
	disabled,
	onRemove,
}: InventoryVariantsProps) {
	const productsByVariant = useProductsByVariant()
	const [query, setQuery] = useState("")
	const items = useMemo(
		() =>
			inventory.variants.map((variant) => ({
				variant,
				productName: productsByVariant[variant.id]?.name ?? "",
				imageUrl: productsByVariant[variant.id]?.imageUrl,
			})),
		[inventory.variants, productsByVariant],
	)
	const filteredItems = useFuse(items, query, FUSE_OPTIONS)

	function renderContent() {
		if (items.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					אין פריטים במלאי
				</p>
			)
		}
		if (filteredItems.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					לא נמצאו תוצאות עבור "{query}"
				</p>
			)
		}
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
						{filteredItems.map((item) => (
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

	return (
		<>
			<SearchBar
				className="h-10 max-w-sm shrink-0 rounded-md"
				value={query}
				placeholder="חיפוש במלאי..."
				onChange={setQuery}
			/>
			<Card className="min-h-0">{renderContent()}</Card>
		</>
	)
}
