import type { OrderItemDto } from "#/api/model"
import {
	GROUP_BY_CONFIG,
	GROUPED_BY_OPTIONS,
	GroupedBy,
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
	// the product is always shown by the item's line item
	const missing = GROUPED_BY_OPTIONS.filter(
		(detail) =>
			detail !== GroupedBy.PRODUCT &&
			!GROUP_BY_CONFIG[groupedBy].details.includes(detail),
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
