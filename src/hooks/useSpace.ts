import { useParams } from "@tanstack/react-router"
import { useListSpaces } from "#/api"

// TODO: the server only looks spaces up by numeric id, so resolve the slug
// (`urlName`) from the full list until there's a get-by-slug endpoint.
export function useSpaceBySlug(spaceSlug: string) {
	const { data: spaces = [], isLoading, error } = useListSpaces()
	const space = spaces.find((s) => s.urlName === spaceSlug)

	return { space, spaces, isLoading, error }
}

/** The space of the admin page we're on, by the slug in the url. */
export function useCurrentSpace() {
	const { spaceSlug } = useParams({ from: "/admin/$spaceSlug" })
	return useSpaceBySlug(spaceSlug)
}
