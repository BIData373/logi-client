import { createFileRoute } from "@tanstack/react-router"
import { Truck } from "lucide-react"
import { pageTitle } from "#/utils/page-title"

export const Route = createFileRoute("/_app/orders")({
	staticData: { label: "ההזמנות שלי", icon: Truck },
	component: OrdersLayout,
	head: () => ({
		meta: [{ title: pageTitle({ label: "ההזמנות שלי", icon: Truck }.label) }],
	}),
})

function OrdersLayout() {
	return <div></div>
}
