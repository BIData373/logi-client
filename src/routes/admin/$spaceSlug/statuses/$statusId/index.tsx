import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { StatusDialog } from "#/components/admin/statuses/StatusDialog"
import { useStatus } from "#/hooks/useStatus"

export const Route = createFileRoute("/admin/$spaceSlug/statuses/$statusId/")({
	component: EditStatus,
})

function EditStatus() {
	const { spaceSlug, statusId } = Route.useParams()
	const status = useStatus(statusId)
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/statuses", params: { spaceSlug } })
	}

	return status && <StatusDialog status={status} onClose={handleClose} />
}
