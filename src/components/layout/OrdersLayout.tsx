import { useState } from "react"
import type { OrderItemDto } from "#/api/model"
import { useUserOrders } from "#/hooks/useUserOrders"
import { ORDER_STATUS, PENDING_STATUS_PREFIX } from "#/utils/order-status"
import { OrderCard } from "../logi/OrderCard"
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

type TabKey = "done" | "pending" | "rejected"
interface TabConfig {
	key: TabKey
	label: string
	filter(item: OrderItemDto): boolean
}

const tabs = [
	{
		key: "done",
		label: "הסתיים",
		filter: (item) => item.status === ORDER_STATUS.done,
	},
	{
		key: "pending",
		label: "בהזמנה",
		filter: (item) => item.status.startsWith(PENDING_STATUS_PREFIX),
	},
	{
		key: "rejected",
		label: "נדחה",
		filter: (item) => item.status === ORDER_STATUS.rejected,
	},
] as const satisfies TabConfig[]

export default function OrdersLayout() {
	const [activeTab, setActiveTab] = useState<TabKey>("pending")

	const { data: orders = [] } = useUserOrders()
	const activeFilter = tabs.find((tab) => tab.key === activeTab)?.filter
	const orderItems = orders
		.flatMap((order) => order.orderItems)
		.filter((item) => activeFilter?.(item) ?? true)

	return (
		<div className="flex flex-col gap-4 p-4">
			<Tabs
				value={activeTab}
				onValueChange={(value) => setActiveTab(value as TabKey)}
			>
				<TabsList>
					{tabs.map((tab) => (
						<TabsTrigger key={tab.key} value={tab.key}>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
			</Tabs>
			<div className="flex flex-col gap-2">
				{orderItems.map((orderItem) => (
					<OrderCard item={orderItem} key={orderItem.id} />
				))}
			</div>
		</div>
	)
}
