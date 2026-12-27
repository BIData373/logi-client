import { createFileRoute, Outlet } from "@tanstack/react-router"
import { getErrorMessage } from "#/components/admin/errors"
import NotFoundLayout from "#/components/layout/NotFoundLayout"
import { Spinner } from "#/components/ui/spinner"
import { useSpaceBySlug } from "#/hooks/useSpace"

export const Route = createFileRoute("/$spaceSlug")({
	component: SpaceLayout,
})

/** Lets the pages below it assume a space the user has joined. */
function SpaceLayout() {
	const { spaceSlug } = Route.useParams()
	const { space, isLoading, error } = useSpaceBySlug(spaceSlug)
	const joined = !!space?.permissionType

	if (isLoading) {
		return (
			<div className="flex h-screen items-center justify-center">
				<Spinner className="size-6" />
			</div>
		)
	}

	if (!space && error) {
		return (
			<p className="p-12 text-center text-destructive-strong">
				{getErrorMessage(error)}
			</p>
		)
	}

	if (!joined) {
		return <NotFoundLayout />
	}

	return <Outlet />
}
