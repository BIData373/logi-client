import { createFileRoute } from "@tanstack/react-router"
import CategoriesLayout from "#/components/layout/CategoriesLayout"
import { pageLabel, pageTitle } from "#/consts/pages"

export const Route = createFileRoute("/_app/categories")({
	component: CategoriesLayout,
	staticData: { title: pageLabel("/categories") },
	head: () => ({ meta: [{ title: pageTitle("/categories") }] }),
})
