import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import AllProductsLayout from "#/components/layout/AllProductsLayout"
import { pageLabel, pageTitle } from "#/consts/pages"

const AllProductsSearchParamsSchema = z.object({
	category: z.number().int().positive().optional(),
})

export const Route = createFileRoute("/_app/_all-products")({
	component: AllProductsLayout,
	validateSearch: AllProductsSearchParamsSchema,
	staticData: { title: pageLabel("/") },
	head: () => ({
		meta: [{ title: pageTitle("/") }],
	}),
})
