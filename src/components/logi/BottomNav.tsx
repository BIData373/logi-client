import { Link, useRouter } from "@tanstack/react-router"
import { cn } from "cn"
import type { FileRoutesById } from "#/routeTree.gen"

const NAV_ROUTES = [
	"/_app/_all-products",
	"/_app/categories",
	"/_app/orders",
	"/_app/profile",
] as const satisfies (keyof FileRoutesById)[]

interface BottomNavProps {
	className?: string
}

export function BottomNav({ className }: BottomNavProps) {
	const router = useRouter()

	return (
		<nav
			className={cn(
				"flex w-full shrink-0 border-t border-border bg-card px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
				className,
			)}
		>
			{NAV_ROUTES.map((id) => {
				const route = router.routesById[id]
				const { label, icon: Icon } = route.options.staticData ?? {}

				return (
					<Link
						key={id}
						to={route.to}
						activeOptions={{ exact: true }}
						className="flex flex-1 flex-col items-center gap-1 rounded-md py-1 text-xs leading-4 font-medium text-muted-foreground outline-none transition-all focus-visible:ring-2 focus-visible:ring-ring data-[status=active]:font-semibold data-[status=active]:text-foreground"
					>
						{({ isActive }) => (
							<>
								<span
									className={cn(
										"flex h-[30px] w-14 items-center justify-center rounded-full transition-colors",
										isActive && "bg-primary-soft",
									)}
								>
									{Icon && (
										<Icon
											className={cn(
												"size-[22px]",
												isActive && "text-primary-strong",
											)}
											strokeWidth={isActive ? 2 : 1.75}
										/>
									)}
								</span>
								<span>{label}</span>
							</>
						)}
					</Link>
				)
			})}
		</nav>
	)
}
