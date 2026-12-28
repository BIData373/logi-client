import { useNavigate, useParams } from "@tanstack/react-router"
import { CheckCircle2, Clock, Ticket, User } from "lucide-react"
import { useGetOrderById } from "#/api"
import { Separator } from "#/components/ui/separator"
import { useAppSpace } from "#/hooks/useSpace"
import { ORDER_PROGRESS_LABELS } from "#/utils/order-status"
import { InfoRow } from "../logi/InfoRow"
import { OrderLineItem } from "../logi/OrderLineItem"
import { Button } from "../ui/button"
import { Card, CardTitle } from "../ui/card"

export default function OrderCompletedLayout() {
	const navigate = useNavigate()
	const { urlName: spaceSlug } = useAppSpace()

	const { orderId } = useParams({
		from: "/$spaceSlug/order-completed/$orderId",
	})
	const { data: order, isLoading } = useGetOrderById({ id: orderId })

	function handleGoHome() {
		navigate({
			to: "/$spaceSlug",
			params: { spaceSlug },
		})
	}

	return (
		!isLoading && (
			<div className="flex flex-col h-screen">
				<div className="flex flex-col flex-1 gap-4 pt-20 items-center p-4">
					<CheckCircle2 className="size-30 text-primary" strokeWidth={1} />
					<h1 className="text-3xl font-medium leading-2">תודה רבה!</h1>
					<h2 className="text-xl text-muted-foreground text-center">
						ההזמנה שלך נקלטה בהצלחה וממתינה לאישור
					</h2>
					<Card className="w-full max-h-85 overflow-y-scroll">
						{order?.orderItems.map((orderItem) => (
							<div key={orderItem.id}>
								<OrderLineItem
									variant={orderItem.variant}
									quantity={orderItem.quantity}
								/>
								<Separator />
							</div>
						))}
					</Card>
					<Card className="w-full">
						<CardTitle className="px-3 py-1.5">פרטי הזמנה:</CardTitle>
						<Separator />
						<div className="p-3 flex flex-col gap-1">
							<InfoRow primary icon={Ticket}>
								מספר הזמנה: {order?.id}
							</InfoRow>
							<InfoRow primary icon={User}>
								הזמנה בעבור: {order?.createdBy.name}
							</InfoRow>
							<InfoRow icon={Clock}>
								סטטוס: {order && ORDER_PROGRESS_LABELS[order.status]}
							</InfoRow>
						</div>
					</Card>
				</div>
				<div className="flex w-full p-4">
					<Button size="lg" className="flex-1" onClick={handleGoHome}>
						חזור למסך הבית
					</Button>
				</div>
			</div>
		)
	)
}
