import type { IFuseOptions } from "fuse.js"
import type { VariantDto } from "#/api/model"
import { useAppSpace } from "#/hooks/useSpace"
import { useSpaceInventory } from "#/hooks/useSpaceInventory"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { Card } from "../../ui/card"
import { AdminListLayout } from "../AdminListLayout"
import { getErrorMessage } from "../errors"
import { InventoryTable } from "./InventoryTable"

const FUSE_OPTIONS = {
	keys: ["product.name", "name", "description", "sku"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<VariantDto>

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
	return (
		<AdminListLayout
			title="מלאי"
			description={`הפריטים הזמינים להזמנה בסביבה ${space.name}. להוספת פריטים יש לעבור לעמוד המוצרים`}
			searchPlaceholder="חיפוש במלאי..."
			emptyMessage="אין פריטים במלאי"
			items={inventory?.variants ?? []}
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
							variants={filtered}
							disabled={isPending}
							onRemove={removeVariant}
						/>
					</Card>
				</>
			)}
		/>
	)
}
