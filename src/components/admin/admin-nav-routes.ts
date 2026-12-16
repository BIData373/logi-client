import type { FileRoutesByFullPath, FileRoutesById } from "#/routeTree.gen"

export const ADMIN_NAV_ROUTES = [
	{ to: "/admin/products", id: "/admin/products" },
	{ to: "/admin/categories", id: "/admin/categories" },
	{ to: "/admin/permissions", id: "/admin/permissions" },
	{ to: "/admin/orders", id: "/admin/orders" },
] as const satisfies {
	to: keyof FileRoutesByFullPath
	id: keyof FileRoutesById
}[]
