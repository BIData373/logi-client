import type { FileRoutesByFullPath, FileRoutesById } from "#/routeTree.gen"

export const ADMIN_NAV_ROUTES: readonly {
	to: keyof FileRoutesByFullPath
	id: keyof FileRoutesById
}[] = []
