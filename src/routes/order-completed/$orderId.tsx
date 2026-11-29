import { createFileRoute, notFound } from "@tanstack/react-router"
import z from "zod"
import OrderCompletedLayout from "#/components/layout/OrderCompletedLayout"

const OrderCompletedParamsSchema = z.object({
	orderId: z.coerce.number().int().positive(),
})

type OrderCompletedParams = z.infer<typeof OrderCompletedParamsSchema>

function withSchema<T>(schema: z.ZodType<T, unknown>) {
	return (raw: Record<string, string>): T => {
		const result = schema.safeParse(raw)

		if (!result.success) {
			throw notFound()
		}

		return result.data
	}
}

export const Route = createFileRoute("/order-completed/$orderId")({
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
