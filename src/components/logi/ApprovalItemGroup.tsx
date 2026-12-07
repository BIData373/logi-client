import { Package } from "lucide-react"
import type { ReactNode } from "react"
import type { OrderItemDto } from "#/api/model"
import type { GroupedBy } from "#/utils/order-grouping"
import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "../ui/accordion"
import { Card } from "../ui/card"
import { InfoRow } from "./InfoRow"
import { GROUP_DETAILS, getOrderDetails } from "./order-details"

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
	const details = getOrderDetails(sample)
	const productTitle = {
		icon: Package,
		text: `מוצר: ${sample.variant.product.name}`,
	}
	// grouping by product shares no order detail, so the product is the title
	const [title = productTitle, ...subtitles] = GROUP_DETAILS[groupedBy].map(
		(detail) => details[detail],
	)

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
