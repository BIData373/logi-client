import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import type { LucideIcon } from "lucide-react"
import type { ComponentType } from "react"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
	const router = createTanStackRouter({
		routeTree,
		notFoundMode: "root",
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		defaultViewTransition: true,
	})

	return router
}

declare module "@tanstack/react-router" {
	interface StaticDataRouteOption {
		label?: string
		icon?: LucideIcon
		HeaderAction?: ComponentType
	}

	interface Register {
		router: ReturnType<typeof getRouter>
	}
}
