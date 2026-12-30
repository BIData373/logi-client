import { createFileRoute } from "@tanstack/react-router"
import { Grid2x2 } from "lucide-react"
import CategoriesAdminLayout from "#/components/admin/categories/CategoriesAdminLayout"
import { requireBi } from "#/utils/bi-guard"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "קטגוריות", icon: Grid2x2 }

export const Route = createFileRoute("/admin/$spaceSlug/categories")({
	staticData,
	beforeLoad: requireBi,
	component: CategoriesAdminLayout,
	head: () => ({ meta: [{ title: pageTitle(`ניהול ${staticData.label}`) }] }),
})
