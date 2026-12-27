import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useListStatuses } from "#/api"
import { StatusDialog } from "#/components/admin/statuses/StatusDialog"
import { useCurrentSpace } from "#/hooks/useSpace"

export const Route = createFileRoute("/admin/$spaceSlug/statuses/$statusId/")({
	component: EditStatus,
})

function EditStatus() {
	const { spaceSlug, statusId } = Route.useParams()
	const space = useCurrentSpace()
	const { data: statuses = [] } = useListStatuses({ spaceId: space.id })
	const navigate = useNavigate()

	const status = statuses.find(({ id }) => id === statusId)

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/statuses", params: { spaceSlug } })
	}

	return status && <StatusDialog status={status} onClose={handleClose} />
}
