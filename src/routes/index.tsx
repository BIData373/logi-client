import { createFileRoute, Navigate } from "@tanstack/react-router"
import { useListSpaces } from "#/api"
import { Spinner } from "#/components/ui/spinner"
import { getRememberedSpace } from "#/utils/last-space"

export const Route = createFileRoute("/")({
	component: SpaceRedirect,
})

/** Sends the user to the space they were last in. */
function SpaceRedirect() {
	const { data: spaces = [], isLoading } = useListSpaces()

	if (isLoading) {
		return (
			<div className="flex h-screen items-center justify-center">
				<Spinner className="size-6" />
			</div>
		)
	}

	const joined = spaces.filter((space) => space.permissionType)
	const space =
		joined.find((s) => s.urlName === getRememberedSpace()) ?? joined.at(0)

	if (!space) {
		return (
			<p className="p-12 text-center text-muted-foreground">
				עדיין לא צורפת לאף סביבה
			</p>
		)
	}

	return (
		<Navigate to="/$spaceSlug" params={{ spaceSlug: space.urlName }} replace />
	)
}
