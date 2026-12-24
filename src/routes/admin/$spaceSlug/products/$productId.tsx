import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import { withSchema } from "#/utils/route-utils"

const ProductParamsSchema = z.object({
	productId: z.coerce.number().int().positive(),
})

type ProductParams = z.infer<typeof ProductParamsSchema>

export const Route = createFileRoute("/admin/$spaceSlug/products/$productId")({
	params: {
		parse: withSchema(ProductParamsSchema),
		stringify: ({ productId }: ProductParams) => ({
			productId: String(productId),
		}),
	},
})
