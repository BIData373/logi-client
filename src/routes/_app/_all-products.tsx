import AllProductsLayout from "#/components/layout/AllProductsLayout"
import { pageTitle } from "#/utils/page-title"
import { createFileRoute } from "@tanstack/react-router"
import { House } from "lucide-react"
import { z } from "zod"

const AllProductsSearchParamsSchema = z.object({
  category: z.number().int().positive().optional(),
})

const staticData = { label: "דף הבית", icon: House }

export const Route = createFileRoute("/_app/_all-products")({
  staticData,
  component: AllProductsLayout,
  validateSearch: AllProductsSearchParamsSchema,
  head: () => ({
    meta: [{ title: pageTitle(staticData.label) }],
  }),
})
