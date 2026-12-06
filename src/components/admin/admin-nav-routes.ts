import type { FileRoutesByFullPath, FileRoutesById } from "#/routeTree.gen"

export const ADMIN_NAV_ROUTES = [
	{ to: "/admin/products", id: "/admin/products" },
] as const satisfies {
	to: keyof FileRoutesByFullPath
	id: keyof FileRoutesById
}[]
