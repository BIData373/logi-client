import { useParams } from "@tanstack/react-router"
import { useListSpaces } from "#/api"

// TODO: Do it better when backend gets get space by slug endpoint
export function useSpaceBySlug(spaceSlug: string) {
	const { data: spaces = [], isLoading, error } = useListSpaces()
	const space = spaces.find(({ urlName }) => urlName === spaceSlug)

	return { space, isLoading, error }
}

// Only for pages under `/$spaceSlug` or `/admin/$spaceSlug`, which render them once the space is found
export function useAppSpace() {
	const { spaceSlug = "" } = useParams({ strict: false })
	const { space } = useSpaceBySlug(spaceSlug)

	if (!space) {
		throw new Error(`Space "${spaceSlug}" is not loaded`)
	}

	return space
}
