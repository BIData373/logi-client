import { createFileRoute, Outlet } from "@tanstack/react-router"
import { AdminSidebar } from "#/components/admin/AdminSidebar"
import NotFoundLayout from "#/components/layout/NotFoundLayout"
import { Spinner } from "#/components/ui/spinner"
import { useSpaceBySlug } from "#/hooks/useSpace"

export const Route = createFileRoute("/admin/$spaceSlug")({
	component: AdminLayout,
})

function AdminLayout() {
	const { spaceSlug } = Route.useParams()
	const { space, isLoading } = useSpaceBySlug(spaceSlug)

	if (isLoading) {
		return (
			<div className="flex h-screen items-center justify-center">
				<Spinner className="size-6" />
			</div>
		)
	}

	if (!space) {
		return <NotFoundLayout />
	}

	return (
		<div className="flex h-screen">
			<AdminSidebar space={space} />
			<main className="flex min-w-0 flex-1 flex-col overflow-hidden p-8">
				<Outlet />
			</main>
		</div>
	)
}
