import type { IFuseOptions } from "fuse.js"
import { countBy } from "lodash"
import { useState } from "react"
import { useListSpaceOrders, useListStatuses } from "#/api"
import { type OrderDto, OrderProgress } from "#/api/model"
import { Accordion } from "#/components/ui/accordion"
import { Badge } from "#/components/ui/badge"
import { useAppSpace } from "#/hooks/useSpace"
import { useUpdateOrderStatus } from "#/hooks/useUpdateOrderStatus"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { ORDER_PROGRESS_LABELS } from "#/utils/order-status"
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs"
import { AdminListLayout } from "../AdminListLayout"
import { getErrorMessage } from "../errors"
import { AdminOrderCard } from "./AdminOrderCard"

const FUSE_OPTIONS = {
	keys: [
		"createdBy.name",
		"createdBy.username",
		{ name: "id", getFn: (order) => String(order.id) },
	],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<OrderDto>

const TABS: OrderProgress[] = [
	OrderProgress.in_progress,
	OrderProgress.done,
	OrderProgress.rejected,
]

export default function OrdersAdminLayout() {
	const space = useAppSpace()
	const spaceId = space.id
	const {
		data: orders = [],
		isLoading,
		error,
	} = useListSpaceOrders({ spaceId })
	const { data: statuses = [] } = useListStatuses({ spaceId })
	const { updateStatus, isPending, error: updateError } = useUpdateOrderStatus()
	const [activeTab, setActiveTab] = useState<OrderProgress>(
		OrderProgress.in_progress,
	)
	const [openOrderIds, setOpenOrderIds] = useState<number[]>([])

	function renderAccordion(visibleOrders: OrderDto[]) {
		if (visibleOrders.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					לא נמצאו הזמנות
				</p>
			)
		}
		return (
			<Accordion
				multiple
				className="gap-3"
				value={openOrderIds}
				onValueChange={setOpenOrderIds}
			>
				{visibleOrders.map((order) => (
					<AdminOrderCard
						key={order.id}
						order={order}
						statuses={statuses}
						disabled={isPending}
						onStatusChange={updateStatus}
					/>
				))}
			</Accordion>
		)
	}

	function renderOrders(matchingOrders: OrderDto[]) {
		const visibleOrders = matchingOrders.filter(
			(order) => order.status === activeTab,
		)
		// the tabs count the matches, showing where a searched order is
		const orderCounts = countBy(matchingOrders, "status")

		return (
			<div className="flex min-h-0 max-w-3xl flex-1 flex-col gap-4">
				{updateError && (
					<p className="text-sm text-destructive-strong">
						{getErrorMessage(updateError)}
					</p>
				)}

				<Tabs value={activeTab} onValueChange={setActiveTab}>
					<TabsList className="w-fit">
						{TABS.map((tab) => (
							<TabsTrigger key={tab} value={tab}>
								{ORDER_PROGRESS_LABELS[tab]}
								<Badge variant="secondary">{orderCounts[tab] ?? 0}</Badge>
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>

				<div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
					{renderAccordion(visibleOrders)}
				</div>
			</div>
		)
	}

	return (
		<AdminListLayout
			title="הזמנות"
			description="ניהול הסטטוסים של הזמנות הסביבה"
			searchPlaceholder="חיפוש לפי שם משתמש או מספר הזמנה..."
			emptyMessage="אין הזמנות עדיין"
			items={orders}
			isLoading={isLoading}
			error={error}
			fuseOptions={FUSE_OPTIONS}
			renderTable={renderOrders}
		/>
	)
}
