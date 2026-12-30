import { getRouteApi } from "@tanstack/react-router"
import { useGetOrderById } from "#/api"
import { useAppSpace } from "#/hooks/useSpace"
import { Header } from "../logi/Header"
import { OrderLineItem } from "../logi/OrderLineItem"
import { Timeline } from "../logi/Timeline"
import { Card } from "../ui/card"
import { Separator } from "../ui/separator"
import { Spinner } from "../ui/spinner"
import NotFoundLayout from "./NotFoundLayout"

const routeApi = getRouteApi("/$spaceSlug/order/$orderId")

export default function OrderLayout() {
	const { orderId } = routeApi.useParams()
	const space = useAppSpace()
	const { data: order, isError } = useGetOrderById(
		{ id: orderId },
		{ query: { retry: false } },
	)

	if (isError || (order && order.spaceId !== space.id)) {
		return <NotFoundLayout />
	}

	function renderContent() {
		if (!order) {
			return (
				<div className="flex justify-center p-12">
					<Spinner className="size-6" />
				</div>
			)
		}
		return order.orderItems.map((item) => (
			<Card key={item.id} className="shrink-0">
				<div className="p-2">
					<OrderLineItem variant={item.variant} quantity={item.quantity} />
				</div>
				<Separator />
				<Timeline item={item} className="p-4" />
			</Card>
		))
	}

	return (
		<div className="flex h-screen flex-col">
			<Header variant="back" title={`הזמנה ${orderId}`} />
			<main className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
				{renderContent()}
			</main>
		</div>
	)
}
