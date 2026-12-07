import { CAN_APPROVE_ORDERS } from "#/components/admin/current-user"
import type { FileRoutesByFullPath, FileRoutesById } from "#/routeTree.gen"

// layout routes without a path are missing from router.getRoutesbyPath
// (like the home page)
// so we need the id
export const NAV_ROUTES = [
	{ to: "/", id: "/_app/_all-products" },
	{ to: "/categories", id: "/_app/categories" },
	{ to: "/orders", id: "/_app/orders" },
	...(CAN_APPROVE_ORDERS
		? [{ to: "/approvals", id: "/_app/approvals" } as const]
		: []),
	{ to: "/profile", id: "/_app/profile" },
] as const satisfies {
	to: keyof FileRoutesByFullPath
	id: keyof FileRoutesById
}[]
