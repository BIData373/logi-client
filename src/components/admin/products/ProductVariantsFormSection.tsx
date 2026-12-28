import { cn } from "cn"
import { Plus } from "lucide-react"
import { useFieldArray, useFormContext } from "react-hook-form"
import { Button } from "../../ui/button"
import type { ProductFormValues } from "./product-form-schema"
import { VariantFormFields } from "./VariantFormFields"

const EMPTY_VARIANT: ProductFormValues["variants"][number] = {
	name: "",
	sku: "",
	description: "",
	isPrivate: false,
}

export function ProductVariantsFormSection() {
	const {
		control,
		formState: { errors },
	} = useFormContext<ProductFormValues>()
	const variants = useFieldArray({ control, name: "variants" })

	return (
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
			{variants.fields.map((field, index) => (
				<VariantFormFields
					key={field.id}
					index={index}
					onRemove={() => variants.remove(index)}
				/>
			))}
		</section>
	)
}
