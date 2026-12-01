import { createFileRoute } from "@tanstack/react-router"
import { House } from "lucide-react"
import { z } from "zod"
import AllProductsLayout from "#/components/layout/AllProductsLayout"
import { pageTitle } from "#/utils/page-title"

const AllProductsSearchParamsSchema = z.object({
	category: z.number().int().positive().optional(),
})

export const Route = createFileRoute("/_app/_all-products")({
	staticData: { label: "דף הבית", icon: House },
	component: AllProductsLayout,
	validateSearch: AllProductsSearchParamsSchema,
	head: () => ({
		meta: [{ title: pageTitle({ label: "דף הבית", icon: House }.label) }],
	}),
})
