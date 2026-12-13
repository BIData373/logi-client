import type { OrderItemDto } from "#/api/model"
import {
	GROUP_BY_CONFIG,
	type GroupedBy,
	ORDER_DETAILS,
} from "#/utils/order-grouping"
import { InfoRow } from "./InfoRow"
import { getOrderDetails } from "./order-details"

interface ApprovalItemDetailsProps {
	item: OrderItemDto
	groupedBy: GroupedBy
}

export default function ApprovalItemDetails({
	item,
	groupedBy,
}: ApprovalItemDetailsProps) {
	const details = getOrderDetails(item)
	const missing = ORDER_DETAILS.filter(
		(detail) => !GROUP_BY_CONFIG[groupedBy].details.includes(detail),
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
