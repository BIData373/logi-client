import { createFileRoute } from "@tanstack/react-router"
import { Truck } from "lucide-react"
import OrdersLayout from "#/components/layout/OrdersLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "ההזמנות שלי", icon: Truck }

export const Route = createFileRoute("/$spaceSlug/_app/orders")({
	staticData,
	component: OrdersLayout,
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})
