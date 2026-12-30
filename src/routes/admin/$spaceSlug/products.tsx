import { createFileRoute } from "@tanstack/react-router"
import { Package } from "lucide-react"
import ProductsAdminLayout from "#/components/admin/products/ProductsAdminLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "מוצרים", icon: Package }

export const Route = createFileRoute("/admin/$spaceSlug/products")({
	staticData,
	component: ProductsAdminLayout,
	head: () => ({ meta: [{ title: pageTitle(`ניהול ${staticData.label}`) }] }),
})
