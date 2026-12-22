import { Controller, useFormContext } from "react-hook-form"
import { useListCategories } from "#/api"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../ui/select"
import { Field } from "../Field"
import type { ProductFormValues } from "./product-form-schema"

/** The category is only chosen when creating: the server can't change it afterwards. */
export function ProductCategoryField() {
	const {
		control,
		formState: { errors },
	} = useFormContext<ProductFormValues>()
	const { data: categories = [], isLoading } = useListCategories()
	const items = categories.map(({ id, name }) => ({ value: id, label: name }))

	return (
		<Field label="קטגוריה" error={errors.categoryId?.message}>
			<Controller
				control={control}
				name="categoryId"
				render={({ field }) => (
					<Select
						items={items}
						value={field.value ?? null}
						disabled={isLoading}
						onValueChange={(id) => field.onChange(id ?? undefined)}
					>
						<SelectTrigger
							className="w-full"
							aria-invalid={!!errors.categoryId}
						>
							<SelectValue placeholder="בחר קטגוריה" />
						</SelectTrigger>
						<SelectContent alignItemWithTrigger={false}>
							{items.map(({ value, label }) => (
								<SelectItem key={value} value={value}>
									{label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				)}
			/>
		</Field>
	)
}
