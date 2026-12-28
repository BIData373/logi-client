import { useAppSpace } from "#/hooks/useSpace"
import { useSpaceInventory } from "#/hooks/useSpaceInventory"
import { Button } from "../../ui/button"
import { Spinner } from "../../ui/spinner"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { InventoryVariants } from "./InventoryVariants"

export default function InventoryAdminLayout() {
	const space = useAppSpace()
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

		if (!inventory) {
			return null
		}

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
