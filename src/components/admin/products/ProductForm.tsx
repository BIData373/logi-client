import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { cn } from "cn"
import { ImagePlus, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import { useFieldArray, useForm } from "react-hook-form"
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
import type { ProductDtoWithVariant } from "#/api/model"
import { Button } from "../../ui/button"
import {
	DialogBody,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import { Input } from "../../ui/input"
import { Textarea } from "../../ui/textarea"
import { getErrorMessage } from "../errors"
import { Field } from "../Field"
import {
	type ProductFormValues,
	productFormSchema,
} from "./product-form-schema"

interface ProductFormProps {
	/** Present when editing. */
	product?: ProductDtoWithVariant
	onDone(): void
}

const EMPTY_VARIANT: ProductFormValues["variants"][number] = {
	name: "",
	sku: "",
	description: "",
	isPrivate: false,
}

export function ProductForm({ product, onDone }: ProductFormProps) {
	const queryClient = useQueryClient()
	const [submitError, setSubmitError] = useState<string>()
	const [newImageUrl, setNewImageUrl] = useState("")

	const createImage = useCreateImage()
	const createProduct = useCreateProduct()
	const updateProduct = useUpdateProduct()
	const createVariant = useCreateVariant()
	const updateVariant = useUpdateVariant()
	const deleteVariant = useDeleteVariant()

	const initialValues: ProductFormValues = {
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

	const {
		register,
		control,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<ProductFormValues>({
		resolver: zodResolver(productFormSchema),
		defaultValues: initialValues,
	})

	const images = useFieldArray({ control, name: "images" })
	const variants = useFieldArray({ control, name: "variants" })

	function handleAddImage() {
		const url = newImageUrl.trim()
		if (!url) return
		images.append({ url })
		setNewImageUrl("")
	}

	async function onSubmit(values: ProductFormValues) {
		setSubmitError(undefined)
		try {
			// New images: register them, then link their ids to the product.
			const addedImages = values.images.filter(
				(image) => image.id === undefined,
			)
			const imagesToAdd = await Promise.all(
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

			let productId: number
			if (product) {
				productId = product.id
				const keptIds = new Set(values.images.map((image) => image.id))
				const imagesToDelete = product.images
					.map((image) => image.id)
					.filter((id) => !keptIds.has(id))

				await updateProduct.mutateAsync({
					pathParams: { id: product.id },
					data: {
						name: values.name,
						description: values.description,
						// The server treats an empty array as "apply to everything", so
						// only send these when there is something to add/remove.
						imagesToAdd: imagesToAdd.length ? imagesToAdd : undefined,
						imagesToDelete: imagesToDelete.length ? imagesToDelete : undefined,
					},
				})
			} else {
				const created = await createProduct.mutateAsync({
					data: {
						name: values.name,
						description: values.description,
						imagesToAdd,
					},
				})
				productId = created.id
			}

			// Variants: delete removed ones, update existing, create new.
			const keptVariantIds = new Set(
				values.variants.map((variant) => variant.id),
			)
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
					await createVariant.mutateAsync({ pathParams: { productId }, data })
				} else {
					await updateVariant.mutateAsync({ pathParams: { id }, data })
				}
			}

			await queryClient.invalidateQueries({
				queryKey: getGetAllProductsQueryKey(),
			})
			await queryClient.invalidateQueries({
				queryKey: getGetProductByIdQueryKey({ id: productId }),
			})
			onDone()
		} catch (error) {
			setSubmitError(getErrorMessage(error))
		}
	}

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="flex min-h-0 flex-1 flex-col"
		>
			<DialogHeader>
				<DialogTitle>{product ? "עריכת מוצר" : "מוצר חדש"}</DialogTitle>
			</DialogHeader>

			<DialogBody className="flex flex-col gap-6">
				<div className="grid gap-4">
					<Field label="שם" error={errors.name?.message}>
						<Input {...register("name")} aria-invalid={!!errors.name} />
					</Field>
					<Field label="תיאור" error={errors.description?.message}>
						<Textarea {...register("description")} rows={3} />
					</Field>
				</div>

				<section className="flex flex-col gap-3">
					<h3 className="text-sm font-semibold">תמונות</h3>
					<div className="flex flex-wrap gap-3">
						{images.fields.map((field, index) => (
							<div key={field.id} className="flex w-28 flex-col gap-1">
								<div className="group relative size-28 overflow-hidden rounded-md border border-border bg-secondary">
									<img
										src={field.url}
										alt=""
										className="size-full object-cover"
									/>
									<Button
										type="button"
										variant="destructive"
										size="icon-sm"
										aria-label="הסרת תמונה"
										className="absolute end-1 top-1 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
										onClick={() => images.remove(index)}
									>
										<Trash2 />
									</Button>
								</div>
								{errors.images?.[index]?.url && (
									<span className="text-xs text-destructive-strong">
										{errors.images[index]?.url?.message}
									</span>
								)}
							</div>
						))}
					</div>
					{(errors.images?.root ?? errors.images)?.message && (
						<p className="text-xs text-destructive-strong">
							{(errors.images?.root ?? errors.images)?.message}
						</p>
					)}
					<div className="flex gap-2">
						<Input
							dir="ltr"
							placeholder="https://example.com/image.jpg"
							value={newImageUrl}
							onChange={(e) => setNewImageUrl(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									e.preventDefault()
									handleAddImage()
								}
							}}
						/>
						<Button type="button" variant="outline" onClick={handleAddImage}>
							<ImagePlus />
							הוספה
						</Button>
					</div>
				</section>

				<section className="flex flex-col gap-3">
					<div className="flex items-center justify-between">
						<h3 className="text-sm font-semibold">סוגים</h3>
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={() => variants.append(EMPTY_VARIANT)}
						>
							<Plus />
							סוג חדש
						</Button>
					</div>
					{variants.fields.length === 0 && (
						<p
							className={cn(
								"rounded-md border border-dashed p-4 text-center text-sm",
								errors.variants
									? "border-destructive text-destructive-strong"
									: "border-border text-muted-foreground",
							)}
						>
							{(errors.variants?.root ?? errors.variants)?.message ??
								"אין סוגים למוצר זה"}
						</p>
					)}
					{variants.fields.map((field, index) => {
						const variantErrors = errors.variants?.[index]
						return (
							<div
								key={field.id}
								className="grid grid-cols-[1fr_1fr_auto] items-start gap-3 rounded-md border border-border p-3"
							>
								<Field label="שם" error={variantErrors?.name?.message}>
									<Input
										{...register(`variants.${index}.name`)}
										aria-invalid={!!variantErrors?.name}
									/>
								</Field>
								<Field label="מק״ט" error={variantErrors?.sku?.message}>
									<Input
										dir="ltr"
										{...register(`variants.${index}.sku`)}
										aria-invalid={!!variantErrors?.sku}
									/>
								</Field>
								<Button
									type="button"
									variant="destructive-soft"
									size="icon"
									aria-label="הסרת סוג"
									className="mt-[26px]"
									onClick={() => variants.remove(index)}
								>
									<Trash2 />
								</Button>
								<Field label="תיאור" className="col-span-2">
									<Input {...register(`variants.${index}.description`)} />
								</Field>
								<label className="mt-[26px] flex h-12 items-center gap-2 text-sm">
									<input
										type="checkbox"
										className="size-4 accent-primary"
										{...register(`variants.${index}.isPrivate`)}
									/>
									פרטי
								</label>
							</div>
						)
					})}
				</section>
			</DialogBody>

			<DialogFooter>
				{submitError && (
					<p className="me-auto text-sm text-destructive-strong">
						{submitError}
					</p>
				)}
				<Button type="button" variant="ghost" onClick={onDone}>
					ביטול
				</Button>
				<Button type="submit" disabled={isSubmitting}>
					{product ? "שמירה" : "יצירה"}
				</Button>
			</DialogFooter>
		</form>
	)
}
