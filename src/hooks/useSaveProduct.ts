import { useQueryClient } from "@tanstack/react-query"
import {
	getGetAllProductsQueryKey,
	getGetProductByIdQueryKey,
	useCreateImage,
	useCreateProduct,
	useCreateVariant,
	useDeleteVariant,
	useUpdateProduct,
	useUpdateVariant,
} from "#/api"
import type { ProductWithVariantsDto } from "#/api/model"
import type { ProductFormValues } from "#/components/admin/products/product-form-schema"

/** Creates or updates a product (with its images and variants) from form values. */
export function useSaveProduct(product?: ProductWithVariantsDto) {
	const queryClient = useQueryClient()

	const createImage = useCreateImage()
	const createProduct = useCreateProduct()
	const updateProduct = useUpdateProduct()
	const createVariant = useCreateVariant()
	const updateVariant = useUpdateVariant()
	const deleteVariant = useDeleteVariant()

	/** Registers the new images and returns their ids. */
	async function createNewImages(values: ProductFormValues) {
		const addedImages = values.images.filter((image) => image.id === undefined)
		return Promise.all(
			addedImages.map(async (image, index) => {
				const created = await createImage.mutateAsync({
					data: {
						url: image.url,
						name: `${values.name} ${index + 1}`,
						isPrimary: false,
					},
				})
				return created.id
			}),
		)
	}

	async function updateExistingProduct(
		existing: ProductWithVariantsDto,
		values: ProductFormValues,
		imagesToAdd: number[],
	) {
		// The server diffs this list against the product's current images.
		const keptImageIds = values.images.flatMap((image) =>
			image.id === undefined ? [] : [image.id],
		)

		await updateProduct.mutateAsync({
			pathParams: { id: existing.id },
			data: {
				name: values.name,
				description: values.description,
				images: [...keptImageIds, ...imagesToAdd],
			},
		})
		return existing.id
	}

	async function createNewProduct(
		values: ProductFormValues,
		categoryId: number,
		imagesToAdd: number[],
	) {
		const created = await createProduct.mutateAsync({
			data: {
				name: values.name,
				description: values.description,
				images: imagesToAdd,
				categoryId,
			},
		})
		return created.id
	}

	/** Deletes removed variants, updates existing ones and creates new ones. */
	async function syncVariants(productId: number, values: ProductFormValues) {
		const keptVariantIds = new Set(values.variants.map((variant) => variant.id))
		const variantsToDelete = (product?.variants ?? []).filter(
			(variant) => !keptVariantIds.has(variant.id),
		)
		await Promise.all(
			variantsToDelete.map((variant) =>
				deleteVariant.mutateAsync({ pathParams: { id: variant.id } }),
			),
		)

		for (const variant of values.variants) {
			const { id, ...data } = variant
			if (id === undefined) {
				await createVariant.mutateAsync({ data: { ...data, productId } })
			} else {
				await updateVariant.mutateAsync({ pathParams: { id }, data })
			}
		}
	}

	async function invalidateProduct(productId: number) {
		await queryClient.invalidateQueries({
			queryKey: getGetAllProductsQueryKey(),
		})
		await queryClient.invalidateQueries({
			queryKey: getGetProductByIdQueryKey({ id: productId }),
		})
	}

	function requireCategoryId({ categoryId }: ProductFormValues) {
		if (categoryId === undefined) throw new Error("יש לבחור קטגוריה")
		return categoryId
	}

	return async function saveProduct(values: ProductFormValues) {
		const imagesToAdd = await createNewImages(values)
		const productId = product
			? await updateExistingProduct(product, values, imagesToAdd)
			: await createNewProduct(values, requireCategoryId(values), imagesToAdd)

		await syncVariants(productId, values)
		await invalidateProduct(productId)
	}
}
