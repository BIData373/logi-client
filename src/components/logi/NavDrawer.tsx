import type { FileRoutesByFullPath } from "#/routeTree.gen"
import { Link, useRouter } from "@tanstack/react-router"
import { cn } from "cn"
import { Check } from "lucide-react"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer"
import { Separator } from "../ui/separator"

const NAV_ROUTES = [
  '/',
  '/categories',
  '/orders',
  '/profile'
] as const satisfies (keyof FileRoutesByFullPath)[]

interface NavDrawerProps {
  open?: boolean
  onOpenChange(open: boolean): void
}

export default function NavDrawer({ open, onOpenChange }: NavDrawerProps) {
  const { routesByPath } = useRouter()
  const routesWithMeta = NAV_ROUTES.map(to => ({ to, ...routesByPath[to].options.staticData }))

  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="shadow-raised">
        <DrawerHeader
          className="flex-row items-center gap-3 px-4 py-5"
          dir="rtl"
        >
          <img
            src="/373.png"
            alt=""
            className="size-12 rounded-full border border-border bg-card object-contain"
          />
          <DrawerTitle className="text-xl leading-7 font-semibold">
            שם היחידה כאן
          </DrawerTitle>
        </DrawerHeader>
        <Separator />
        <nav className="flex flex-col gap-1 p-2" dir="rtl">
          {routesWithMeta.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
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
          )
          )}
        </nav>
      </DrawerContent>
    </Drawer>
  )
}
