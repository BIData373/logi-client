import { useSearch } from "@tanstack/react-router"
import { groupBy } from "lodash"
import { useGetUserOrders } from "#/api"
import type { OrderItemDto } from "#/api/model"
import { useOrderApproval } from "#/hooks/useOrderApproval"
import { GROUP_KEYS } from "#/utils/order-grouping"
import { ORDER_STATUS } from "#/utils/order-status"
import { CURRENT_USER_ID } from "../admin/current-user"
import { getErrorMessage } from "../admin/errors"
import { ApprovalItem } from "../logi/ApprovalItem"
import ApprovalItemDetails from "../logi/ApprovalItemDetails"
import ApprovalItemGroup from "../logi/ApprovalItemGroup"
import { Accordion } from "../ui/accordion"
import { Spinner } from "../ui/spinner"

export default function ApprovalsLayout() {
	const { groupBy: groupedBy } = useSearch({ from: "/_app/approvals" })
	// TODO: fetch the orders awaiting this user's approval once the backend
	// supports it, for now these are the mock user's own orders
	const {
		data: orders = [],
		isLoading,
		error: loadError,
	} = useGetUserOrders({ id: CURRENT_USER_ID })
	const { approveOrderItem, rejectOrderItem, error } = useOrderApproval()

	const pendingItems = orders
		.flatMap((order) => order.orderItems)
		.filter((item) => item.status === ORDER_STATUS.pendingApproval)

	const groups = groupBy(pendingItems, GROUP_KEYS[groupedBy])

	if (isLoading) {
		return (
			<div className="flex justify-center p-12">
				<Spinner className="size-6" />
			</div>
		)
	}

	if (loadError) {
		return (
			<p className="p-8 text-center text-destructive-strong">
				{getErrorMessage(loadError)}
			</p>
		)
	}

	return (
		<div className="flex flex-col gap-2 p-4">
			{error && (
				<p className="text-center text-destructive-strong">
					{getErrorMessage(error)}
				</p>
			)}
			{pendingItems.length === 0 ? (
				<p className="p-12 text-center text-muted-foreground">
					אין הזמנות הממתינות לאישור
				</p>
			) : (
				<Accordion>
					{Object.entries(groups).map(([groupKey, items]) => (
						<ApprovalItemGroup
							key={`${groupedBy}-${groupKey}`}
							groupedBy={groupedBy}
							// groupBy never creates an empty group
							sample={items[0] as OrderItemDto}
						>
							{items.map((item) => (
								<ApprovalItem
									key={item.id}
									item={item}
									details={
										<ApprovalItemDetails item={item} groupedBy={groupedBy} />
									}
									onApprove={() => approveOrderItem(item.id)}
									onReject={() => rejectOrderItem(item.id)}
								/>
							))}
						</ApprovalItemGroup>
					))}
				</Accordion>
			)}
		</div>
	)
}
