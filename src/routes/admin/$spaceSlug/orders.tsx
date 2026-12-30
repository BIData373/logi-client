import { createFileRoute } from "@tanstack/react-router"
import { Truck } from "lucide-react"
import OrdersAdminLayout from "#/components/admin/orders/OrdersAdminLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "הזמנות", icon: Truck }

export const Route = createFileRoute("/admin/$spaceSlug/orders")({
	staticData,
	component: OrdersAdminLayout,
	head: () => ({ meta: [{ title: pageTitle(`ניהול ${staticData.label}`) }] }),
})
