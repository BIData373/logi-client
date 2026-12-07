import { Calendar, Package, Ticket, User } from "lucide-react"
import type { ReactNode } from "react"
import type { OrderItemDto } from "#/api/model"
import { formatDate } from "#/utils/date-utils"
import type { GroupedBy } from "#/utils/order-grouping"
import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "../ui/accordion"
import { Card } from "../ui/card"
import { InfoRow } from "./InfoRow"

interface ApprovalItemGroupProps {
	groupedBy: GroupedBy
	// any item of the group, used for the details the whole group shares
	sample: OrderItemDto
	children: ReactNode
}

export default function ApprovalItemGroup({
	children,
	groupedBy,
	sample,
}: ApprovalItemGroupProps) {
	const details = {
		order_id: { icon: Ticket, text: `מספר הזמנה: ${sample.orderId}` },
		order_date: {
			icon: Calendar,
			text: `תאריך הזמנה: ${formatDate(sample.createdAt)}`,
		},
		// TODO: show the user's name once the backend can return users
		created_by: { icon: User, text: `הזמנה בעבור: ${sample.createdBy}` },
		product: { icon: Package, text: `מוצר: ${sample.variant.product.name}` },
	}
	const title = details[groupedBy]
	// only an order's items are guaranteed to share the other details
	const subtitles =
		groupedBy === "order_id" ? [details.order_date, details.created_by] : []

	return (
		<AccordionItem>
			<AccordionTrigger className="items-center">
				<InfoRow primary icon={title.icon} className="text-lg">
					{title.text}
				</InfoRow>
			</AccordionTrigger>
			<AccordionContent>
				<Card className="p-4 flex flex-col gap-2">
					{subtitles.map(({ icon, text }) => (
						<InfoRow key={text} icon={icon}>
							{text}
						</InfoRow>
					))}
					<div className="flex flex-col gap-2">{children}</div>
				</Card>
			</AccordionContent>
		</AccordionItem>
	)
}
