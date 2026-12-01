import { pageTitle } from "#/utils/page-title"
import { createFileRoute } from "@tanstack/react-router"
import { Truck } from "lucide-react"

const staticData = { label: "ההזמנות שלי", icon: Truck }

export const Route = createFileRoute("/_app/orders")({
  staticData,
  component: OrdersLayout,
  head: () => ({
    meta: [{ title: pageTitle(staticData.label) }],
  }),
})

function OrdersLayout() {
  return <div></div>
}
