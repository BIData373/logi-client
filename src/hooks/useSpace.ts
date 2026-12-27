import { useParams } from "@tanstack/react-router"
import { useListSpaces } from "#/api"

// TODO: Do it better when backend gets get space by slug endpoint
export function useSpaceBySlug(spaceSlug: string) {
	const { data: spaces = [], isLoading, error } = useListSpaces()
	const space = spaces.find(({ urlName }) => urlName === spaceSlug)

	return { space, isLoading, error }
}

// Only for pages under `/admin/$spaceSlug`, which renders them once the space is found
export function useCurrentSpace() {
	const { spaceSlug } = useParams({ from: "/admin/$spaceSlug" })
	const { space } = useSpaceBySlug(spaceSlug)

	if (!space) {
		throw new Error(`Space "${spaceSlug}" is not loaded`)
	}

	return space
}

export function useAppSpace() {
	const { spaceSlug } = useParams({ from: "/$spaceSlug" })
	const { space } = useSpaceBySlug(spaceSlug)

	if (!space) {
		throw new Error(`Space "${spaceSlug}" is not loaded`)
	}

	return space
}
