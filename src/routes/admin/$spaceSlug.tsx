import { createFileRoute, Outlet } from "@tanstack/react-router"
import { PermissionType } from "#/api/model"
import { AdminSidebar } from "#/components/admin/AdminSidebar"
import { getErrorMessage } from "#/components/admin/errors"
import NotFoundLayout from "#/components/layout/NotFoundLayout"
import { Spinner } from "#/components/ui/spinner"
import { useSpaceBySlug } from "#/hooks/useSpace"
import { AuthorizationWrapper } from "#/wrappers/AuthorizationWrapper"

export const Route = createFileRoute("/admin/$spaceSlug")({
	component: AdminLayout,
})

function AdminLayout() {
	const { spaceSlug } = Route.useParams()
	const { space, isLoading, error } = useSpaceBySlug(spaceSlug)

	if (isLoading) {
		return (
			<div className="flex h-screen items-center justify-center">
				<Spinner className="size-6" />
			</div>
		)
	}

	if (!space && error) {
		return (
			<p className="p-8 text-center text-destructive-strong">
				{getErrorMessage(error)}
			</p>
		)
	}

	if (!space) {
		return <NotFoundLayout />
	}

	return (
		<div className="flex h-screen">
			<AdminSidebar spaceSlug={spaceSlug} />
			<main className="flex min-w-0 flex-1 flex-col overflow-hidden p-8">
				<AuthorizationWrapper
					key={space.id}
					type={PermissionType.MANAGER}
					permission={space.permissionType}
				>
					<Outlet />
				</AuthorizationWrapper>
			</main>
		</div>
	)
}
