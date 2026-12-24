import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import { withSchema } from "#/utils/route-utils"

const CategoryParamsSchema = z.object({
	categoryId: z.coerce.number().int().positive(),
})

type CategoryParams = z.infer<typeof CategoryParamsSchema>

export const Route = createFileRoute(
	"/admin/$spaceSlug/categories/$categoryId",
)({
	params: {
		parse: withSchema(CategoryParamsSchema),
		stringify: ({ categoryId }: CategoryParams) => ({
			categoryId: String(categoryId),
		}),
	},
})
