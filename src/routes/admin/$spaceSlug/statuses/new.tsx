import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { StatusDialog } from "#/components/admin/statuses/StatusDialog"

export const Route = createFileRoute("/admin/$spaceSlug/statuses/new")({
	component: NewStatus,
})

function NewStatus() {
	const { spaceSlug } = Route.useParams()
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/statuses", params: { spaceSlug } })
	}

	return <StatusDialog onClose={handleClose} />
}
