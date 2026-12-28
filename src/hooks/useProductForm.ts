import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import type { ProductWithVariantsDto } from "#/api/model"
import { getErrorMessage } from "#/components/admin/errors"
import {
	type ProductFormValues,
	productFormSchema,
} from "#/components/admin/products/product-form-schema"
import { useSaveProduct } from "./useSaveProduct"

function toFormValues(product?: ProductWithVariantsDto): ProductFormValues {
	return {
		name: product?.name ?? "",
		description: product?.description ?? "",
		images: product?.images.map(({ id, url }) => ({ id, url })) ?? [],
		variants:
			product?.variants.map(({ id, name, sku, description, isPrivate }) => ({
				id,
				name,
				sku,
				description,
				isPrivate,
			})) ?? [],
	}
}

/** Form state and submit handling for creating/editing a product. */
export function useProductForm(
	product: ProductWithVariantsDto | undefined,
	onDone: () => void,
) {
	const [submitError, setSubmitError] = useState<string>()
	const saveProduct = useSaveProduct(product)

	const form = useForm<ProductFormValues>({
		resolver: zodResolver(productFormSchema),
		defaultValues: toFormValues(product),
	})

	async function onSubmit(values: ProductFormValues) {
		setSubmitError(undefined)
		if (!product && values.categoryId === undefined) {
			form.setError("categoryId", { message: "יש לבחור קטגוריה" })
			return
		}
		try {
			await saveProduct(values)
			onDone()
		} catch (error) {
			setSubmitError(getErrorMessage(error))
		}
	}

	return { form, submitError, onSubmit: form.handleSubmit(onSubmit) }
}
