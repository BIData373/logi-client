import { createFileRoute } from "@tanstack/react-router"
import { House } from "lucide-react"
import { z } from "zod"
import AllProductsLayout from "#/components/layout/AllProductsLayout"
import { pageTitle } from "#/utils/page-title"

const AllProductsSearchParamsSchema = z.object({
	category: z.number().int().positive().optional(),
})

const staticData = { label: "דף הבית", icon: House }

export const Route = createFileRoute("/$spaceSlug/_app/")({
	staticData,
	component: AllProductsLayout,
	validateSearch: AllProductsSearchParamsSchema,
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})
