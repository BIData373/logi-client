import { useParams } from "@tanstack/react-router"
import { useListSpaces } from "#/api"

// TODO: the server only looks spaces up by numeric id, so resolve the slug
// (`urlName`) from the full list until there's a get-by-slug endpoint.
export function useSpaceBySlug(spaceSlug: string) {
	const { data: spaces = [], isLoading, error } = useListSpaces()
	const space = spaces.find(({ urlName }) => urlName === spaceSlug)

	return { space, isLoading, error }
}

// Only for pages under `/$spaceSlug`, which renders them once the space is found
export function useAppSpace() {
	const { spaceSlug } = useParams({ from: "/$spaceSlug" })
	const { space } = useSpaceBySlug(spaceSlug)

	if (!space) {
		throw new Error(`Space "${spaceSlug}" is not loaded`)
	}

	return { space, spaceSlug }
}
