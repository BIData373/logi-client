import {
	createFileRoute,
	isMatch,
	Outlet,
	useMatches,
} from "@tanstack/react-router"
import { useState } from "react"
import { BottomNav } from "#/components/logi/BottomNav"
import { Header } from "#/components/logi/Header"
import NavDrawer from "#/components/logi/NavDrawer"

export const Route = createFileRoute("/_app")({
	component: AppLayout,
})

function AppLayout() {
	const title = useMatches({
		select: (matches) =>
			matches.filter((match) => isMatch(match, "staticData.label")).at(-1)
				?.staticData.label ?? "לוגי",
	})

	const [drawerOpen, setDrawerOpen] = useState(false)

	return (
		<div className="flex h-screen flex-col" dir="rtl">
			<Header title={title} onMenu={() => setDrawerOpen(true)} />
			<NavDrawer onOpenChange={setDrawerOpen} open={drawerOpen} />

			<main className="flex-1 overflow-scroll">
				<Outlet />
			</main>
			<BottomNav />
		</div>
	)
}
