import { createFileRoute, Navigate } from "@tanstack/react-router"
import { useListSpaces } from "#/api"
import { getErrorMessage } from "#/components/admin/errors"
import { Spinner } from "#/components/ui/spinner"

export const Route = createFileRoute("/")({
	component: SpaceRedirect,
})

/** Sends the user to the first space they've joined. */
function SpaceRedirect() {
	const { data: spaces = [], isLoading, error } = useListSpaces()

	if (isLoading) {
		return (
			<div className="flex h-screen items-center justify-center">
				<Spinner className="size-6" />
			</div>
		)
	}

	const space = spaces.find(({ permissionType }) => permissionType)

	if (!space) {
		return (
			<p className="p-12 text-center text-muted-foreground">
				{error ? getErrorMessage(error) : "עדיין לא צורפת לאף סביבה"}
			</p>
		)
	}

	return (
		<Navigate to="/$spaceSlug" params={{ spaceSlug: space.urlName }} replace />
	)
}
