import type { IFuseOptions } from "fuse.js"
import { useState } from "react"
import { useGetUserOrders } from "#/api"
import type { OrderDto } from "#/api/model"
import { useOrderUpdate } from "#/hooks/useOrderUpdate"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { isFinalStatus, ORDER_STATUS } from "#/utils/order-status"
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs"
import { AdminListLayout } from "../AdminListLayout"
import { CURRENT_USER_ID } from "../current-user"
import { getErrorMessage } from "../errors"
import { OrdersTable } from "./OrdersTable"

const FUSE_OPTIONS = {
	keys: ["id", "status"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<OrderDto>

type TabKey = "active" | "done" | "rejected"
interface TabConfig {
	key: TabKey
	label: string
	emptyMessage: string
	filter(order: OrderDto): boolean
}

const tabs = [
	{
		key: "active",
		label: "פעילות",
		emptyMessage: "אין הזמנות פעילות",
		// Orders start as "created", so active is everything not yet decided.
		filter: ({ status }) => !isFinalStatus(status),
	},
	{
		key: "done",
		label: "הושלמו",
		emptyMessage: "אין הזמנות שהושלמו",
		filter: (order) => order.status === ORDER_STATUS.approved,
	},
	{
		key: "rejected",
		label: "נדחו",
		emptyMessage: "אין הזמנות שנדחו",
		filter: (order) => order.status === ORDER_STATUS.rejected,
	},
] as const satisfies TabConfig[]

function isTabKey(value: unknown): value is TabKey {
	return tabs.some((tab) => tab.key === value)
}

export default function OrdersAdminLayout() {
	const [activeTab, setActiveTab] = useState<TabKey>("active")
	// TODO: fetch all orders once the backend has a get all orders endpoint
	const {
		data: orders = [],
		isLoading,
		error,
	} = useGetUserOrders({ id: CURRENT_USER_ID })
	const { updateOrder, isPending, error: updateError } = useOrderUpdate()

	const { filter, emptyMessage } =
		tabs.find((tab) => tab.key === activeTab) ?? tabs[0]
	const tabOrders = orders.filter(filter)

	function handleTabChange(value: unknown) {
		if (isTabKey(value)) setActiveTab(value)
	}

	function handleStatusChange(orderId: number, status: string) {
		updateOrder({ pathParams: { id: orderId }, data: { status } })
	}

	function handleEstimatedDateChange(orderId: number, estimatedDate: Date) {
		updateOrder({
			pathParams: {
				id: orderId,
			},
			data: { estimatedDate },
		})
	}

	return (
		<AdminListLayout
			title="הזמנות"
			description="ניהול הזמנות המשתמשים"
			searchPlaceholder="חיפוש הזמנה..."
			emptyMessage={emptyMessage}
			items={tabOrders}
			isLoading={isLoading}
			error={error}
			fuseOptions={FUSE_OPTIONS}
			toolbar={
				<>
					<Tabs
						value={activeTab}
						onValueChange={handleTabChange}
						className="mb-4"
					>
						<TabsList className="w-fit">
							{tabs.map(({ key, label }) => (
								<TabsTrigger key={key} value={key} className="px-6">
									{label}
								</TabsTrigger>
							))}
						</TabsList>
					</Tabs>

					{updateError && (
						<p className="mb-4 text-destructive-strong">
							{getErrorMessage(updateError)}
						</p>
					)}
				</>
			}
			renderTable={(filtered) => (
				<OrdersTable
					orders={filtered}
					disabled={isPending}
					onStatusChange={handleStatusChange}
					onEstimatedDateChange={handleEstimatedDateChange}
				/>
			)}
		/>
	)
}
