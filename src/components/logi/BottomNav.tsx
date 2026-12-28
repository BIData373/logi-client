import { Link, useRouter } from "@tanstack/react-router"
import { cn } from "cn"
import { useAppSpace } from "#/hooks/useSpace"
import { useNavRoutes } from "./nav-routes"

interface BottomNavProps {
	className?: string
}

export function BottomNav({ className }: BottomNavProps) {
	const { routesById } = useRouter()
	const { urlName: spaceSlug } = useAppSpace()
	const routesWithMeta = useNavRoutes().map(({ to, id }) => ({
		to,
		...routesById[id].options.staticData,
	}))

	return (
		<nav
			className={cn(
				"flex w-full shrink-0 border-t border-border bg-card px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
				className,
			)}
		>
			{routesWithMeta.map(({ to, icon: Icon, label }) => (
				<Link
					key={to}
					to={to}
					params={{ spaceSlug }}
					activeOptions={{ exact: true, includeSearch: false }}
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
			))}
		</nav>
	)
}
