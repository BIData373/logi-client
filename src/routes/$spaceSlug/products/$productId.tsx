import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import ProductLayout from "#/components/layout/ProductLayout"
import { withSchema } from "#/utils/route-utils"

const ProductParamsSchema = z.object({
	productId: z.coerce.number().int().positive(),
})

type ProductParams = z.infer<typeof ProductParamsSchema>

const ProductSearchParamsSchema = z.object({
	variant: z.number().int().positive().optional(),
})

export const Route = createFileRoute("/$spaceSlug/products/$productId")({
	component: ProductLayout,
	params: {
		parse: withSchema(ProductParamsSchema),
		stringify: ({ productId }: ProductParams) => ({
			productId: String(productId),
		}),
	},
	validateSearch: ProductSearchParamsSchema,
	head: () => ({
		meta: [
			{
				title: "נעליי חיר צבאיות | לוגי",
			},
		],
	}),
})
