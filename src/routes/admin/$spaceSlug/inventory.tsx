import { createFileRoute } from "@tanstack/react-router"
import { Boxes } from "lucide-react"
import InventoryAdminLayout from "#/components/admin/inventory/InventoryAdminLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "מלאי", icon: Boxes }

export const Route = createFileRoute("/admin/$spaceSlug/inventory")({
	staticData,
	component: InventoryAdminLayout,
	head: () => ({ meta: [{ title: pageTitle(`ניהול ${staticData.label}`) }] }),
})
