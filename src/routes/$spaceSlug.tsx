import { createFileRoute, Outlet } from "@tanstack/react-router"
import { useEffect } from "react"
import NotFoundLayout from "#/components/layout/NotFoundLayout"
import { Spinner } from "#/components/ui/spinner"
import { useSpaceBySlug } from "#/hooks/useSpace"
import { rememberSpace } from "#/utils/last-space"

export const Route = createFileRoute("/$spaceSlug")({
	component: SpaceLayout,
})

/** Lets the pages below it assume a space the user has joined. */
function SpaceLayout() {
	const { spaceSlug } = Route.useParams()
	const { space, isLoading } = useSpaceBySlug(spaceSlug)
	const joined = !!space?.permissionType

	useEffect(() => {
		if (joined) rememberSpace(spaceSlug)
	}, [joined, spaceSlug])

	if (isLoading) {
		return (
			<div className="flex h-screen items-center justify-center">
				<Spinner className="size-6" />
			</div>
		)
	}

	if (!joined) {
		return <NotFoundLayout />
	}

	return <Outlet />
}
