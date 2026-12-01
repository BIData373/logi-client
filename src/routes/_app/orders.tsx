import { createFileRoute } from "@tanstack/react-router"
import { pageLabel, pageTitle } from "#/consts/pages"

export const Route = createFileRoute("/_app/orders")({
	component: OrdersLayout,
	staticData: { title: pageLabel("/orders") },
	head: () => ({ meta: [{ title: pageTitle("/orders") }] }),
})

function OrdersLayout() {
	return <div></div>
}
