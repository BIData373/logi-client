import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useListStatuses } from "#/api"
import { DeleteStatusDialog } from "#/components/admin/statuses/DeleteStatusDialog"
import { useCurrentSpace } from "#/hooks/useSpace"

export const Route = createFileRoute(
	"/admin/$spaceSlug/statuses/$statusId/delete",
)({
	component: DeleteStatus,
})

function DeleteStatus() {
	const { spaceSlug, statusId } = Route.useParams()
	const space = useCurrentSpace()
	const { data: statuses = [] } = useListStatuses({ spaceId: space.id })
	const navigate = useNavigate()

	const status = statuses.find(({ id }) => id === statusId)

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/statuses", params: { spaceSlug } })
	}

	return status && <DeleteStatusDialog status={status} onClose={handleClose} />
}
