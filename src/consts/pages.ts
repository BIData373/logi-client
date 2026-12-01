import { Grid2x2, House, type LucideIcon, Truck, User } from "lucide-react"
import type { FileRouteTypes } from "../routeTree.gen"

// extract top-level routes (without "$") from route gen
type StaticRoute = Exclude<FileRouteTypes["to"], `${string}$${string}`>

interface Page {
	icon: LucideIcon
	label: string
	href: StaticRoute
}

export const PAGES: Page[] = [
	{
		icon: House,
		label: "דף הבית",
		href: "/",
	},
	{
		icon: Grid2x2,
		label: "קטגוריות",
		href: "/categories",
	},
	{
		icon: Truck,
		label: "ההזמנות שלי",
		href: "/orders",
	},
	{
		icon: User,
		label: "האיזור האישי",
		href: "/profile",
	},
]

export function pageLabel(href: string) {
	return PAGES.find((page) => page.href === href)?.label
}

export function pageTitle(href: string) {
	const label = pageLabel(href)
	return label ? `${label} | לוגי` : "לוגי"
}
