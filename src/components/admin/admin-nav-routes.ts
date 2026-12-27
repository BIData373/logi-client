import type { FileRoutesByFullPath, FileRoutesById } from "#/routeTree.gen"

export const ADMIN_NAV_ROUTES = [
	{ to: "/admin/$spaceSlug/orders", id: "/admin/$spaceSlug/orders" },
	{ to: "/admin/$spaceSlug/statuses", id: "/admin/$spaceSlug/statuses" },
	{ to: "/admin/$spaceSlug/products", id: "/admin/$spaceSlug/products" },
	{ to: "/admin/$spaceSlug/categories", id: "/admin/$spaceSlug/categories" },
	{ to: "/admin/$spaceSlug/inventory", id: "/admin/$spaceSlug/inventory" },
	{ to: "/admin/$spaceSlug/permissions", id: "/admin/$spaceSlug/permissions" },
] as const satisfies {
	to: keyof FileRoutesByFullPath
	id: keyof FileRoutesById
}[]
