import { Package } from "lucide-react"
import type { PropsWithChildren } from "react"
import type { OrderItemDto } from "#/api/model"
import { GROUP_BY_CONFIG, type GroupedBy } from "#/utils/order-grouping"
import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "../ui/accordion"
import { Card } from "../ui/card"
import { InfoRow } from "./InfoRow"
import { getOrderDetails } from "./order-details"

interface ApprovalItemGroupProps {
	groupedBy: GroupedBy
	items: OrderItemDto[]
}

export default function ApprovalItemGroup({
	children,
	groupedBy,
	items,
}: PropsWithChildren<ApprovalItemGroupProps>) {
	const [sample] = items
	if (!sample) {
		return null
	}

	const details = getOrderDetails(sample)
	const [titleDetail, ...subtitleDetails] = GROUP_BY_CONFIG[groupedBy].details

	// grouping by product shares no order detail, so the product is the title
	const title = titleDetail
		? details[titleDetail]
		: { icon: Package, text: `מוצר: ${sample.variant.product.name}` }

	return (
		<AccordionItem>
			<AccordionTrigger className="items-center">
				<InfoRow primary icon={title.icon} className="text-lg">
					{title.text}
				</InfoRow>
			</AccordionTrigger>
			<AccordionContent>
				<Card className="p-4 flex flex-col gap-2">
					{subtitleDetails.map((detail) => (
						<InfoRow key={detail} icon={details[detail].icon}>
							{details[detail].text}
						</InfoRow>
					))}
					<div className="flex flex-col gap-2">{children}</div>
				</Card>
			</AccordionContent>
		</AccordionItem>
	)
}
