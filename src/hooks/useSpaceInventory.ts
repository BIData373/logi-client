import { useQueryClient } from "@tanstack/react-query"
import {
	getGetInventoryByIdQueryKey,
	getGetSpaceQueryKey,
	getListInventoriesQueryKey,
	useCreateInventory,
	useGetInventoryById,
	useGetSpace,
	useUpdateInventory,
} from "#/api"
import type { SpaceDto } from "#/api/model"

/** The inventory of a space (a space has at most one) and ways to change it. */
export function useSpaceInventory(space: SpaceDto) {
	const queryClient = useQueryClient()
	// The space list doesn't include the inventory, so read the space itself
	const {
		data: fullSpace,
		isLoading: isSpaceLoading,
		error: spaceError,
	} = useGetSpace({ id: space.id })
	const inventoryId = fullSpace?.inventory?.id

	const {
		data: inventory,
		isLoading: isInventoryLoading,
		error: inventoryError,
	} = useGetInventoryById(
		{ id: inventoryId ?? 0 },
		{ query: { enabled: inventoryId !== undefined } },
	)

	const createInventory = useCreateInventory({
		mutation: {
			onSuccess: () =>
				queryClient.invalidateQueries({
					queryKey: getGetSpaceQueryKey({ id: space.id }),
				}),
		},
	})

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

	function create(variants: number[] = [], onSuccess?: () => void) {
		createInventory.mutate(
			{ data: { name: `מלאי ${space.name}`, spaceId: space.id, variants } },
			{ onSuccess },
		)
	}

	function setVariants(ids: number[], onSuccess?: () => void) {
		if (!inventory) {
			return
		}
		updateInventory.mutate(
			{ pathParams: { id: inventory.id }, data: { variants: ids } },
			{ onSuccess },
		)
	}

	/** Adds a variant, creating the space's inventory first if it has none. */
	function addVariant(variantId: number, onSuccess: () => void) {
		if (isSpaceLoading || isInventoryLoading) {
			return
		}
		if (inventoryId === undefined) {
			create([variantId], onSuccess)
		} else {
			setVariants([...variantIds, variantId], onSuccess)
		}
	}

	return {
		inventory,
		hasInventory: inventoryId !== undefined,
		variantIds,
		isLoading:
			isSpaceLoading || (inventoryId !== undefined && isInventoryLoading),
		isPending: createInventory.isPending || updateInventory.isPending,
		error:
			spaceError ??
			inventoryError ??
			createInventory.error ??
			updateInventory.error,
		create,
		addVariant,
		removeVariant: (variantId: number) =>
			setVariants(variantIds.filter((id) => id !== variantId)),
	}
}
