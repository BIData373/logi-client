import type { IFuseOptions } from "fuse.js"
import { useMemo } from "react"
import { useProductsByVariant } from "#/hooks/useProductsByVariant"
import { useAppSpace } from "#/hooks/useSpace"
import { useSpaceInventory } from "#/hooks/useSpaceInventory"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { Card } from "../../ui/card"
import { AdminListLayout } from "../AdminListLayout"
import { getErrorMessage } from "../errors"
import type { InventoryItem } from "./InventoryRow"
import { InventoryTable } from "./InventoryTable"

const FUSE_OPTIONS = {
	keys: ["productName", "variant.name", "variant.description", "variant.sku"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<InventoryItem>

export default function InventoryAdminLayout() {
	const space = useAppSpace()
	const {
		inventory,
		isLoading,
		isPending,
		loadError,
		updateError,
		removeVariant,
	} = useSpaceInventory(space)
	const productsByVariant = useProductsByVariant()

	const items = useMemo(
		() =>
			(inventory?.variants ?? []).map((variant) => ({
				variant,
				productName: productsByVariant[variant.id]?.name ?? "",
				imageUrl: productsByVariant[variant.id]?.imageUrl,
			})),
		[inventory?.variants, productsByVariant],
	)

	return (
		<AdminListLayout
			title="מלאי"
			description={`הפריטים הזמינים להזמנה בסביבה ${space.name}. להוספת פריטים יש לעבור לעמוד המוצרים`}
			searchPlaceholder="חיפוש במלאי..."
			emptyMessage="אין פריטים במלאי"
			items={items}
			isLoading={isLoading}
			error={loadError}
			fuseOptions={FUSE_OPTIONS}
			renderTable={(filtered) => (
				<>
					{updateError && (
						<p className="mb-4 text-sm text-destructive-strong">
							{getErrorMessage(updateError)}
						</p>
					)}
					<Card className="min-h-0">
						<InventoryTable
							items={filtered}
							disabled={isPending}
							onRemove={removeVariant}
						/>
					</Card>
				</>
			)}
		/>
	)
}
