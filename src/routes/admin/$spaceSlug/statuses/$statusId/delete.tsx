import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { DeleteStatusDialog } from "#/components/admin/statuses/DeleteStatusDialog"
import { useStatus } from "#/hooks/useStatus"

export const Route = createFileRoute(
	"/admin/$spaceSlug/statuses/$statusId/delete",
)({
	component: DeleteStatus,
})

function DeleteStatus() {
	const { spaceSlug, statusId } = Route.useParams()
	const status = useStatus(statusId)
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/statuses", params: { spaceSlug } })
	}

	return status && <DeleteStatusDialog status={status} onClose={handleClose} />
}
