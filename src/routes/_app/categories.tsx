import { createFileRoute } from "@tanstack/react-router"
import { Grid2x2 } from "lucide-react"
import CategoriesLayout from "#/components/layout/CategoriesLayout"
import { pageTitle } from "#/utils/page-title"

export const Route = createFileRoute("/_app/categories")({
	staticData: { label: "קטגוריות", icon: Grid2x2 },
	component: CategoriesLayout,
	head: () => ({
		meta: [{ title: pageTitle({ label: "קטגוריות", icon: Grid2x2 }.label) }],
	}),
})
