import { FormProvider } from "react-hook-form"
import type { ProductWithVariantsDto } from "#/api/model"
import { useProductForm } from "#/hooks/useProductForm"
import { Button } from "../../ui/button"
import {
	DialogBody,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import { Input } from "../../ui/input"
import { Textarea } from "../../ui/textarea"
import { Field } from "../Field"
import { ProductCategoryField } from "./ProductCategoryField"
import { ProductImagesFormSection } from "./ProductImagesFormSection"
import { ProductVariantsFormSection } from "./ProductVariantsFormSection"

interface ProductFormProps {
	/** Present when editing. */
	product?: ProductWithVariantsDto
	onDone(): void
}

export function ProductForm({ product, onDone }: ProductFormProps) {
	const { form, submitError, onSubmit } = useProductForm(product, onDone)
	const {
		register,
		formState: { errors, isSubmitting },
	} = form

	return (
		<FormProvider {...form}>
			<form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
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
						{!product && <ProductCategoryField />}
					</div>

					<ProductImagesFormSection />
					<ProductVariantsFormSection />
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
		</FormProvider>
	)
}
