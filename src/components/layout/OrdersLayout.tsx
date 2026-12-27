import { useState } from "react"
import { useListMyOrders } from "#/api"
import { OrderProgress } from "#/api/model"
import { useAppSpace } from "#/hooks/useSpace"
import { getErrorMessage } from "../admin/errors"
import { OrderCard } from "../logi/OrderCard"
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"

const tabs = [
	{ key: OrderProgress.done, label: "הסתיים" },
	{ key: OrderProgress.in_progress, label: "בהזמנה" },
	{ key: OrderProgress.rejected, label: "נדחה" },
]

export default function OrdersLayout() {
	const { space } = useAppSpace()
	const [activeTab, setActiveTab] = useState<OrderProgress>(
		OrderProgress.in_progress,
	)

	const { data: orders = [], error } = useListMyOrders({ spaceId: space.id })
	const orderItems = orders
		.flatMap((order) => order.orderItems)
		.filter((item) => item.status.progress === activeTab)

	return (
		<div className="flex flex-col gap-4 p-4">
			<Tabs
				value={activeTab}
				onValueChange={(value) => setActiveTab(value as OrderProgress)}
			>
				<TabsList>
					{tabs.map((tab) => (
						<TabsTrigger key={tab.key} value={tab.key}>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
			</Tabs>
			{error && (
				<p className="text-center text-destructive-strong">
					{getErrorMessage(error)}
				</p>
			)}
			<div className="flex flex-col gap-2">
				{orderItems.map((orderItem) => (
					<OrderCard item={orderItem} key={orderItem.id} />
				))}
			</div>
		</div>
	)
}
