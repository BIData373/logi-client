import { useSearch } from "@tanstack/react-router"
import { groupBy } from "lodash"
import { useGetUserOrders } from "#/api"
import { useOrderApproval } from "#/hooks/useOrderApproval"
import { GROUP_BY_CONFIG } from "#/utils/order-grouping"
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
	const { data: orders = [], isLoading } = useGetUserOrders({
		id: CURRENT_USER_ID,
	})
	const { approveOrderItem, rejectOrderItem, error, isPending } =
		useOrderApproval()

	const pendingItems = orders
		.flatMap((order) => order.orderItems)
		.filter((item) => item.status === ORDER_STATUS.pendingApproval)

	// split orders into groups (by order id, product id, etc..)
	const groups = groupBy(pendingItems, GROUP_BY_CONFIG[groupedBy].getKey)

	if (isLoading) {
		return (
			<div className="flex justify-center p-12">
				<Spinner className="size-6" />
			</div>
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
							items={items}
						>
							{items.map((item) => (
								<ApprovalItem
									key={item.id}
									variant={item.variant}
									quantity={item.quantity}
									details={
										<ApprovalItemDetails item={item} groupedBy={groupedBy} />
									}
									disabled={isPending}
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
