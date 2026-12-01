import CategoriesLayout from "#/components/layout/CategoriesLayout"
import { pageTitle } from "#/utils/page-title"
import { createFileRoute } from "@tanstack/react-router"
import { Grid2x2 } from "lucide-react"

const staticData = { label: "קטגוריות", icon: Grid2x2 }

export const Route = createFileRoute("/_app/categories")({
  staticData,
  component: CategoriesLayout,
  head: () => ({
    meta: [{ title: pageTitle(staticData.label) }],
  }),
})
