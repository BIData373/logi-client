import { createFileRoute } from "@tanstack/react-router"
import z from "zod"
import OrderCompletedLayout from "#/components/layout/OrderCompletedLayout"
import { withSchema } from "#/utils/route-utils"

const OrderCompletedParamsSchema = z.object({
	orderId: z.coerce.number().int().positive(),
})

type OrderCompletedParams = z.infer<typeof OrderCompletedParamsSchema>

export const Route = createFileRoute("/$spaceSlug/order-completed/$orderId")({
	component: OrderCompletedLayout,
	head: () => ({
		meta: [{ title: "סיכום הזמנה | לוגי" }],
	}),
	params: {
		parse: withSchema(OrderCompletedParamsSchema),
		stringify: ({ orderId }: OrderCompletedParams) => ({
			orderId: String(orderId),
		}),
	},
})
