import { Link, useNavigate, useRouter } from "@tanstack/react-router"
import { cn } from "cn"
import { Check, LayoutDashboard } from "lucide-react"
import { useListSpaces } from "#/api"
import { PermissionType } from "#/api/model"
import { useAppSpace } from "#/hooks/useSpace"
import { isPermitted } from "#/utils/permissions"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer"
import { Separator } from "../ui/separator"
import { useNavRoutes } from "./nav-routes"
import { SpaceSelect } from "./SpaceSelect"

interface NavDrawerProps {
	open?: boolean
	onOpenChange(open: boolean): void
}

export default function NavDrawer({ open, onOpenChange }: NavDrawerProps) {
	const { routesById } = useRouter()
	const space = useAppSpace()
	const { urlName: spaceSlug } = space
	const navigate = useNavigate()
	const { data: spaces = [] } = useListSpaces()
	const joinedSpaces = spaces.filter(({ permissionType }) => permissionType)
	const isManager = isPermitted(PermissionType.MANAGER, space.permissionType)
	const routesWithMeta = useNavRoutes().map(({ to, id }) => ({
		to,
		...routesById[id].options.staticData,
	}))

	function handleSpaceSelect(nextSlug: string) {
		navigate({ to: "/$spaceSlug", params: { spaceSlug: nextSlug } })
		onOpenChange(false)
	}

	return (
		<Drawer swipeDirection="right" open={open} onOpenChange={onOpenChange}>
			<DrawerContent className="shadow-raised">
				<DrawerHeader className="flex-row items-center gap-3 px-4 py-5">
					<img
						src="/373.png"
						alt=""
						className="size-12 rounded-full border border-border bg-card object-contain"
					/>
					<DrawerTitle className="sr-only">תפריט</DrawerTitle>
					<SpaceSelect
						value={space.urlName}
						spaces={joinedSpaces}
						className="min-w-0 flex-1"
						onSelect={handleSpaceSelect}
					/>
				</DrawerHeader>
				<Separator />
				<nav className="flex flex-col gap-1 p-2">
					{routesWithMeta.map(({ to, icon: Icon, label }) => (
						<Link
							key={to}
							to={to}
							params={{ spaceSlug }}
							activeOptions={{ exact: true, includeSearch: false }}
							onClick={() => onOpenChange(false)}
							className="flex h-12 items-center gap-3 rounded-md px-3 text-start text-[15px] font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring data-[status=active]:bg-accent data-[status=active]:text-foreground"
						>
							{({ isActive }) => (
								<>
									{Icon && (
										<Icon
											className={cn(
												"size-[22px] shrink-0",
												isActive && "text-primary-strong",
											)}
										/>
									)}
									<span className="flex-1">{label}</span>
									{isActive && (
										<Check
											className="size-5 text-primary-strong"
											strokeWidth={2}
										/>
									)}
								</>
							)}
						</Link>
					))}
				</nav>
				{isManager && (
					<div className="mt-auto p-2">
						<Separator className="mb-2" />
						<Link
							to="/admin/$spaceSlug/products"
							params={{ spaceSlug }}
							className="flex h-12 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
						>
							<LayoutDashboard className="size-[22px] shrink-0" />
							מעבר לממשק ניהול
						</Link>
					</div>
				)}
			</DrawerContent>
		</Drawer>
	)
}
