import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
	getGetAllCategoriesQueryKey,
	useCreateCategory,
	useCreateImage,
	useUpdateCategory,
} from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { Button } from "../../ui/button"
import {
	Dialog,
	DialogBody,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import { Input } from "../../ui/input"
import { CURRENT_USER_ID } from "../current-user"
import { getErrorMessage } from "../errors"
import { Field } from "../Field"

const schema = z.object({
	name: z.string().trim().min(1, "שם הקטגוריה חובה"),
	slug: z
		.string()
		.trim()
		.min(1, "Slug חובה")
		.regex(/^[a-z0-9-]+$/, "אותיות קטנות באנגלית, מספרים ומקפים בלבד"),
	imageUrl: z.url("כתובת תמונה לא תקינה"),
})

type FormValues = z.infer<typeof schema>

interface CategoryDialogProps {
	/** Undefined means creating a new category. */
	category?: CategoryWithImageDto
	onClose(): void
}

export function CategoryDialog({ category, onClose }: CategoryDialogProps) {
	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-w-md">
				<CategoryForm category={category} onDone={onClose} />
			</DialogContent>
		</Dialog>
	)
}

function CategoryForm({
	category,
	onDone,
}: {
	category?: CategoryWithImageDto
	onDone(): void
}) {
	const queryClient = useQueryClient()
	const [submitError, setSubmitError] = useState<string>()
	const createImage = useCreateImage()

	const mutationOptions = {
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetAllCategoriesQueryKey(),
				})
			},
		},
	}

	const createCategory = useCreateCategory(mutationOptions)
	const updateCategory = useUpdateCategory(mutationOptions)

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		resolver: zodResolver(schema),
		defaultValues: {
			name: category?.name ?? "",
			slug: category?.slug ?? "",
			imageUrl: category?.image?.url ?? "",
		},
	})
	const imageUrl = watch("imageUrl")

	async function onSubmit(values: FormValues) {
		setSubmitError(undefined)
		try {
			// Only register a new image when the url actually changed.
			let imageId: number | undefined
			if (values.imageUrl !== category?.image?.url) {
				const image = await createImage.mutateAsync({
					data: { url: values.imageUrl, name: values.name, isPrimary: true },
				})
				imageId = image.id
			}

			const data = { name: values.name, slug: values.slug, imageId }
			if (category) {
				await updateCategory.mutateAsync({
					pathParams: { id: category.id },
					data,
				})
			} else {
				await createCategory.mutateAsync({
					pathParams: { createdBy: CURRENT_USER_ID },
					data,
				})
			}

			onDone()
		} catch (error) {
			setSubmitError(getErrorMessage(error))
		}
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
			<DialogHeader>
				<DialogTitle>{category ? "עריכת קטגוריה" : "קטגוריה חדשה"}</DialogTitle>
			</DialogHeader>
			<DialogBody className="flex flex-col gap-4">
				<Field label="שם" error={errors.name?.message}>
					<Input {...register("name")} aria-invalid={!!errors.name} />
				</Field>
				<Field label="Slug" error={errors.slug?.message}>
					<Input dir="ltr" {...register("slug")} aria-invalid={!!errors.slug} />
				</Field>
				<Field label="כתובת תמונה" error={errors.imageUrl?.message}>
					<Input
						dir="ltr"
						placeholder="https://example.com/image.jpg"
						{...register("imageUrl")}
						aria-invalid={!!errors.imageUrl}
					/>
				</Field>
				{imageUrl && !errors.imageUrl && (
					<img
						src={imageUrl}
						alt=""
						className="size-20 rounded-full border border-border object-cover"
					/>
				)}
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
					{category ? "שמירה" : "יצירה"}
				</Button>
			</DialogFooter>
		</form>
	)
}
