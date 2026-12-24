import { Link, useNavigate, useRouter } from "@tanstack/react-router"
import { cn } from "cn"
import { LayoutDashboard, Store } from "lucide-react"
import type { SpaceDto } from "#/api/model"
import { useSpaceBySlug } from "#/hooks/useSpace"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../ui/select"
import { Separator } from "../ui/separator"
import { ADMIN_NAV_ROUTES } from "./admin-nav-routes"

interface AdminSidebarProps {
	space: SpaceDto
}

export function AdminSidebar({ space }: AdminSidebarProps) {
	const { routesById } = useRouter()
	const navigate = useNavigate()
	const { spaces } = useSpaceBySlug(space.urlName)
	const spaceItems = spaces.map(({ urlName, name }) => ({
		value: urlName,
		label: name,
	}))

	function handleSpaceChange(spaceSlug: string | null) {
		if (!spaceSlug || spaceSlug === space.urlName) return
		navigate({
			to: "/admin/$spaceSlug/products",
			params: { spaceSlug },
		})
	}

	const routesWithMeta = ADMIN_NAV_ROUTES.map(({ to, id }) => ({
		to,
		...routesById[id].options.staticData,
	}))

	return (
		<aside className="flex w-64 shrink-0 flex-col border-e border-border bg-card">
			<div className="flex items-center gap-3 px-4 py-5">
				<span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
					<LayoutDashboard className="size-5" />
				</span>
				<div className="leading-tight">
					<div className="font-heading text-lg font-semibold">לוגי</div>
					<div className="text-xs text-muted-foreground">ממשק ניהול</div>
				</div>
			</div>
			<div className="p-2">
				<Select
					items={spaceItems}
					value={space.urlName}
					onValueChange={handleSpaceChange}
				>
					<SelectTrigger aria-label="סביבה" className="h-10 w-full rounded-md">
						<SelectValue />
					</SelectTrigger>
					<SelectContent className="p-1">
						{spaceItems.map(({ value, label }) => (
							<SelectItem key={value} value={value}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
			<Separator />
			<nav className="flex flex-1 flex-col gap-1 p-2">
				{routesWithMeta.map(({ to, label, icon: Icon }) => (
					<Link
						key={to}
						to={to}
						params={{ spaceSlug: space.urlName }}
						className="flex h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring data-[status=active]:bg-accent data-[status=active]:text-foreground"
					>
						{({ isActive }) => (
							<>
								{Icon && (
									<Icon
										className={cn(
											"size-5 shrink-0",
											isActive && "text-primary-strong",
										)}
									/>
								)}
								{label}
							</>
						)}
					</Link>
				))}
			</nav>
			<Separator />
			<div className="p-2">
				<Link
					to="/"
					className="flex h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
				>
					<Store className="size-5 shrink-0" />
					חזרה לאפליקציה
				</Link>
			</div>
		</aside>
	)
}
