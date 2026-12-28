import { z } from "zod"

export const productFormSchema = z
	.object({
		name: z.string().trim().min(1, "שם המוצר חובה"),
		description: z.string(),
		// Required when creating (checked in useProductForm); never changes on edit.
		categoryId: z.number().optional(),
		images: z
			.array(
				z.object({
					id: z.number().optional(),
					url: z.url("כתובת תמונה לא תקינה"),
				}),
			)
			.min(1, "יש להוסיף לפחות תמונה אחת"),
		variants: z
			.array(
				z.object({
					id: z.number().optional(),
					name: z.string().trim().min(1, "שם חובה"),
					sku: z.string().trim().min(1, "מק״ט חובה"),
					description: z.string(),
					isPrivate: z.boolean(),
				}),
			)
			.min(1, "יש להוסיף לפחות סוג אחד"),
	})
	.superRefine((value, ctx) => {
		const seen = new Set<string>()
		value.variants.forEach((variant, index) => {
			const sku = variant.sku.trim()
			if (sku && seen.has(sku)) {
				ctx.addIssue({
					code: "custom",
					path: ["variants", index, "sku"],
					message: "מק״ט כפול",
				})
			}
			seen.add(sku)
		})
	})

export type ProductFormValues = z.infer<typeof productFormSchema>
