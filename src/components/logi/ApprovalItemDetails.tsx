import type { OrderItemDto } from "#/api/model"
import type { GroupedBy } from "#/utils/order-grouping"
import { InfoRow } from "./InfoRow"
import { GROUP_DETAILS, getOrderDetails, ORDER_DETAILS } from "./order-details"

interface ApprovalItemDetailsProps {
	item: OrderItemDto
	groupedBy: GroupedBy
}

// the details of an item which its group doesn't already show
export default function ApprovalItemDetails({
	item,
	groupedBy,
}: ApprovalItemDetailsProps) {
	const details = getOrderDetails(item)
	const missing = ORDER_DETAILS.filter(
		(detail) => !GROUP_DETAILS[groupedBy].includes(detail),
	)

	return (
		missing.length > 0 && (
			<div className="flex flex-col gap-1">
				{missing.map((detail) => (
					<InfoRow key={detail} icon={details[detail].icon}>
						{details[detail].text}
					</InfoRow>
				))}
			</div>
		)
	)
}
