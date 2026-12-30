import { createFileRoute } from "@tanstack/react-router"
import z from "zod"
import OrderLayout from "#/components/layout/OrderLayout"
import { pageTitle } from "#/utils/page-title"
import { withSchema } from "#/utils/route-utils"

const OrderParamsSchema = z.object({
	orderId: z.coerce.number().int().positive(),
})

type OrderParams = z.infer<typeof OrderParamsSchema>

export const Route = createFileRoute("/$spaceSlug/order/$orderId")({
	component: OrderLayout,
	head: () => ({
		meta: [{ title: pageTitle("מעקב הזמנה") }],
	}),
	params: {
		parse: withSchema(OrderParamsSchema),
		stringify: ({ orderId }: OrderParams) => ({
			orderId: String(orderId),
		}),
	},
})
