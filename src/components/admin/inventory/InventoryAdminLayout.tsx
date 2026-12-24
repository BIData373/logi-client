import { useQueries } from "@tanstack/react-query"
import type { IFuseOptions } from "fuse.js"
import { Trash2 } from "lucide-react"
import { useMemo, useState } from "react"
import { getGetProductByIdQueryOptions, useGetAllProducts } from "#/api"
import type { InventoryDto, SpaceDto, VariantDto } from "#/api/model"
import { useFuse } from "#/hooks/useFuse"
import { useCurrentSpace } from "#/hooks/useSpace"
import { useSpaceInventory } from "#/hooks/useSpaceInventory"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { SearchBar } from "../../logi/SearchBar"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"

export default function InventoryAdminLayout() {
	const { space } = useCurrentSpace()
	return space && <SpaceInventory space={space} />
}

function SpaceInventory({ space }: { space: SpaceDto }) {
	const {
		inventory,
		hasInventory,
		isLoading,
		isPending,
		error,
		create,
		removeVariant,
	} = useSpaceInventory(space)

	function renderContent() {
		if (isLoading) {
			return (
				<div className="flex justify-center p-12">
					<Spinner className="size-6" />
				</div>
			)
		}

		if (!hasInventory) {
			return (
				<div className="flex flex-col items-center gap-3 p-12">
					<p className="text-muted-foreground">לסביבה הזו אין מלאי עדיין</p>
					<Button disabled={isPending} onClick={() => create()}>
						יצירת מלאי
					</Button>
				</div>
			)
		}

		if (!inventory) return null

		return (
			<InventoryVariants
				inventory={inventory}
				disabled={isPending}
				onRemove={removeVariant}
			/>
		)
	}

	return (
		<>
			<PageHeader
				title="מלאי"
				description={`הפריטים הזמינים להזמנה בסביבה ${space.name}. להוספת פריטים יש לעבור לעמוד המוצרים`}
			/>
			<div className="flex min-h-0 max-w-4xl flex-1 flex-col gap-4">
				{error && (
					<p className="text-sm text-destructive-strong">
						{getErrorMessage(error)}
					</p>
				)}
				{renderContent()}
			</div>
		</>
	)
}

// TODO: the server leaves `product` out of an inventory's variants (despite
// its schema), so look each variant's product up from the products' own
// variants. Drop this once the inventory response includes the product.
interface VariantProduct {
	name: string
	imageUrl?: string
}

function useProductsByVariant() {
	const { data: products = [] } = useGetAllProducts()
	// A plain object, so react-query's structural sharing keeps it referentially
	// stable between renders (the search index depends on that)
	return useQueries({
		queries: products.map(({ id }) => getGetProductByIdQueryOptions({ id })),
		combine: (results) => {
			const products: Record<number, VariantProduct> = {}
			for (const { data: product } of results) {
				for (const variant of product?.variants ?? []) {
					products[variant.id] = {
						name: product?.name ?? "",
						imageUrl: product?.images[0]?.url,
					}
				}
			}
			return products
		},
	})
}

const FUSE_OPTIONS = {
	keys: ["productName", "variant.name", "variant.description", "variant.sku"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<{
	variant: VariantDto
	productName: string
	imageUrl?: string
}>

interface InventoryVariantsProps {
	inventory: InventoryDto
	disabled: boolean
	onRemove(variantId: number): void
}

function InventoryVariants({
	inventory,
	disabled,
	onRemove,
}: InventoryVariantsProps) {
	const productsByVariant = useProductsByVariant()
	const [query, setQuery] = useState("")
	const rows = useMemo(
		() =>
			inventory.variants.map((variant) => ({
				variant,
				productName: productsByVariant[variant.id]?.name ?? "",
				imageUrl: productsByVariant[variant.id]?.imageUrl,
			})),
		[inventory.variants, productsByVariant],
	)
	const filteredRows = useFuse(rows, query, FUSE_OPTIONS)

	return (
		<>
			<SearchBar
				className="h-10 max-w-sm shrink-0 rounded-md"
				value={query}
				placeholder="חיפוש במלאי..."
				onChange={setQuery}
			/>
			<Card className="min-h-0">
				{inventory.variants.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין פריטים במלאי
					</p>
				) : filteredRows.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						לא נמצאו תוצאות עבור "{query}"
					</p>
				) : (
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
								{filteredRows.map(({ variant, productName, imageUrl }) => (
									<TableRow key={variant.id}>
										<TableCell>
											<span className="flex size-12 items-center justify-center overflow-hidden rounded-sm bg-secondary">
												{imageUrl && (
													<img
														src={imageUrl}
														alt=""
														className="size-full object-cover"
													/>
												)}
											</span>
										</TableCell>
										<TableCell className="font-medium">
											{productName || "…"}
										</TableCell>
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
								))}
							</TableBody>
						</Table>
					</div>
				)}
			</Card>
		</>
	)
}
