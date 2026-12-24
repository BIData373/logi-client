import { useParams } from "@tanstack/react-router"
import { useListSpaces } from "#/api"

// TODO: Do it better when backend gets get space by slug endpoint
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

export function useAppSpace() {
	const { spaceSlug } = useParams({ from: "/$spaceSlug" })
	const { space } = useSpaceBySlug(spaceSlug)

	if (!space) {
		throw new Error(`Space "${spaceSlug}" is not loaded`)
	}

	return space
}
