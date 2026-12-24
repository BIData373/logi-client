import type { OrderDto } from "#/api/model"

export const USER_ORDERS_QUERY_KEY = ["userOrders"] as const

// TODO: the server no longer exposes the current user's orders over HTTP
// (`OrderService.getUserOrdersById` has no route, and `GET /orders/:id` is the
// only read). Until it does, there's nothing to fetch, so this returns an empty
// list. Swap in the generated query once an endpoint exists.
export function useUserOrders() {
	const orders: OrderDto[] = []
	return { data: orders, isLoading: false }
}
