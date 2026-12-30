import { createFileRoute } from "@tanstack/react-router"
import { Grid2x2 } from "lucide-react"
import CategoriesLayout from "#/components/layout/CategoriesLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "קטגוריות", icon: Grid2x2 }

export const Route = createFileRoute("/$spaceSlug/_app/categories")({
	staticData,
	component: CategoriesLayout,
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})
