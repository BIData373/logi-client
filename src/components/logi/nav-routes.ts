import { useCanApproveOrders } from "#/hooks/useCanApproveOrders"
import type { FileRoutesByFullPath, FileRoutesById } from "#/routeTree.gen"

// layout routes without a path are missing from router.getRoutesbyPath
// (like the home page)
// so we need the id
const ROUTES = [
	{ to: "/$spaceSlug", id: "/$spaceSlug/_app/" },
	{ to: "/$spaceSlug/categories", id: "/$spaceSlug/_app/categories" },
	{ to: "/$spaceSlug/orders", id: "/$spaceSlug/_app/orders" },
	{ to: "/$spaceSlug/approvals", id: "/$spaceSlug/_app/approvals" },
	{ to: "/$spaceSlug/profile", id: "/$spaceSlug/_app/profile" },
] as const satisfies {
	to: keyof FileRoutesByFullPath
	id: keyof FileRoutesById
}[]

/** The navigation routes the current user has access to. */
export function useNavRoutes() {
	const canApprove = useCanApproveOrders()
	return ROUTES.filter(
		(route) => route.to !== "/$spaceSlug/approvals" || canApprove,
	)
}
