import { useSearch } from "@tanstack/react-router"
import { groupBy } from "lodash"
import { useListPendingApprovals } from "#/api"
import { PermissionType } from "#/api/model"
import { useOrderApproval } from "#/hooks/useOrderApproval"
import { useAppSpace } from "#/hooks/useSpace"
import { GROUP_BY_CONFIG } from "#/utils/order-grouping"
import { STATUS_COLORS } from "#/utils/order-status"
import { AuthorizationWrapper } from "#/wrappers/AuthorizationWrapper"
import { getErrorMessage } from "../admin/errors"
import { ApprovalItem } from "../logi/ApprovalItem"
import ApprovalItemDetails from "../logi/ApprovalItemDetails"
import ApprovalItemGroup from "../logi/ApprovalItemGroup"
import { Accordion } from "../ui/accordion"
import { Badge } from "../ui/badge"
import { Spinner } from "../ui/spinner"

export default function ApprovalsLayout() {
	const space = useAppSpace()
	const { groupBy: groupedBy } = useSearch({
		from: "/$spaceSlug/_app/approvals",
	})
	const {
		data: orders = [],
		isLoading,
		error: loadError,
	} = useListPendingApprovals({ spaceId: space.id })
	const { approveOrderItem, rejectOrderItem, error, isPending } =
		useOrderApproval()

	// each order holds only the items waiting for approval
	const pendingItems = orders.flatMap((order) => order.orderItems)

	// split orders into groups (by order id, product id, etc..)
	const groups = groupBy(pendingItems, GROUP_BY_CONFIG[groupedBy].getKey)

	if (isLoading) {
		return (
			<div className="flex justify-center p-12">
				<Spinner className="size-6" />
			</div>
		)
	}

	const displayedError = loadError ?? error

	return (
		<AuthorizationWrapper
			type={PermissionType.APPROVER}
			permission={space.permissionType}
		>
			<div className="flex flex-col gap-2 p-4">
				{displayedError && (
					<p className="text-center text-destructive-strong">
						{getErrorMessage(displayedError)}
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
											<>
												<ApprovalItemDetails
													item={item}
													groupedBy={groupedBy}
												/>
												<Badge
													className={
														STATUS_COLORS[item.status.color].badgeClass
													}
												>
													{item.status.label}
												</Badge>
											</>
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
		</AuthorizationWrapper>
	)
}
