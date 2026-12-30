import { useQueryClient } from "@tanstack/react-query"
import {
	getGetInventoryByIdQueryKey,
	getListInventoriesQueryKey,
	useGetInventoryById,
	useGetSpace,
	useUpdateInventory,
} from "#/api"
import type { SpaceDto } from "#/api/model"

/** The inventory of a space (every space has exactly one) and ways to change it. */
export function useSpaceInventory(space: SpaceDto) {
	const queryClient = useQueryClient()
	// The space list doesn't include the inventory, so read the space itself
	const {
		data: fullSpace,
		isLoading: isSpaceLoading,
		error: spaceError,
	} = useGetSpace({ id: space.id })
	const inventoryId = fullSpace?.inventory?.id
	// The backend creates an inventory together with every space
	const missingInventoryError =
		fullSpace && !fullSpace.inventory ? new Error("לסביבה הזו אין מלאי") : null

	const {
		data: inventory,
		isLoading: isInventoryLoading,
		error: inventoryError,
	} = useGetInventoryById(
		{ id: inventoryId ?? 0 },
		{ query: { enabled: inventoryId !== undefined } },
	)

	const updateInventory = useUpdateInventory({
		mutation: {
			onSuccess: (_, { pathParams }) =>
				Promise.all([
					queryClient.invalidateQueries({
						queryKey: getGetInventoryByIdQueryKey({ id: pathParams.id }),
					}),
					queryClient.invalidateQueries({
						queryKey: getListInventoriesQueryKey(),
					}),
				]),
		},
	})

	const variantIds = inventory?.variants.map(({ id }) => id) ?? []

	function setVariants(ids: number[], onSuccess?: () => void) {
		if (!inventory) {
			return
		}
		updateInventory.mutate(
			{ pathParams: { id: inventory.id }, data: { variants: ids } },
			{ onSuccess },
		)
	}

	return {
		inventory,
		variantIds,
		isLoading: isSpaceLoading || isInventoryLoading,
		isPending: updateInventory.isPending,
		loadError: spaceError ?? missingInventoryError ?? inventoryError,
		updateError: updateInventory.error,
		addVariant: (variantId: number, onSuccess: () => void) =>
			setVariants([...variantIds, variantId], onSuccess),
		removeVariant: (variantId: number) =>
			setVariants(variantIds.filter((id) => id !== variantId)),
	}
}
