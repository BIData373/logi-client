import {
	createFileRoute,
	isMatch,
	Outlet,
	useMatches,
	useNavigate,
} from "@tanstack/react-router"
import { Bell, ShoppingBag } from "lucide-react"
import { useState } from "react"
import { BottomNav } from "#/components/logi/BottomNav"
import { Header } from "#/components/logi/Header"
import IconButton from "#/components/logi/IconButton"
import NavDrawer from "#/components/logi/NavDrawer"

export const Route = createFileRoute("/$spaceSlug/_app")({
	component: AppLayout,
})

function AppLayout() {
	const navigate = useNavigate()
	const { spaceSlug } = Route.useParams()

	const title = useMatches({
		select: (matches) =>
			matches.filter((match) => isMatch(match, "staticData.label")).at(-1)
				?.staticData.label ?? "לוגי",
	})

	const HeaderAction = useMatches({
		select: (matches) => matches.at(-1)?.staticData.HeaderAction,
	})

	const [drawerOpen, setDrawerOpen] = useState(false)

	function handleOpenCart() {
		navigate({
			to: "/$spaceSlug/cart",
			params: { spaceSlug },
		})
	}

	function handleOpenDrawer() {
		setDrawerOpen(true)
	}

	return (
		<div className="flex h-screen flex-col">
			<Header
				title={title}
				onMenu={handleOpenDrawer}
				actions={
					<>
						{HeaderAction && <HeaderAction />}
						<IconButton icon={ShoppingBag} onClick={handleOpenCart} />
						<IconButton icon={Bell} />
					</>
				}
			/>
			<NavDrawer onOpenChange={setDrawerOpen} open={drawerOpen} />

			<main className="flex-1 overflow-scroll">
				<Outlet />
			</main>
			<BottomNav />
		</div>
	)
}
