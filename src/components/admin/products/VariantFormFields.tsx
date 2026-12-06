import { Trash2 } from "lucide-react"
import { useFormContext } from "react-hook-form"
import { Button } from "../../ui/button"
import { Input } from "../../ui/input"
import { Field } from "../Field"
import type { ProductFormValues } from "./product-form-schema"

interface VariantFormFieldsProps {
	index: number
	onRemove(): void
}

export function VariantFormFields({ index, onRemove }: VariantFormFieldsProps) {
	const {
		register,
		formState: { errors },
	} = useFormContext<ProductFormValues>()
	const variantErrors = errors.variants?.[index]

	return (
		<div className="grid grid-cols-[1fr_1fr_auto] items-start gap-3 rounded-md border border-border p-3">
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
				onClick={onRemove}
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
}
