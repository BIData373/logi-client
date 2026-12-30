import { useListStatuses } from "#/api"
import { useAppSpace } from "#/hooks/useSpace"

// TODO: fetch the status by id once the backend has get status by id
export function useStatus(statusId: number) {
	const space = useAppSpace()
	const { data: statuses = [] } = useListStatuses({ spaceId: space.id })

	return statuses.find(({ id }) => id === statusId)
}
