import { useNavigate, useParams } from "@tanstack/react-router"
import type { StatusDto } from "#/api/model"

export function useStatusActions() {
	const navigate = useNavigate()
	const { spaceSlug } = useParams({ from: "/admin/$spaceSlug" })

	function openCreateDialog() {
		navigate({ to: "/admin/$spaceSlug/statuses/new", params: { spaceSlug } })
	}

	function openEditDialog(status: StatusDto) {
		navigate({
			to: "/admin/$spaceSlug/statuses/$statusId",
			params: { spaceSlug, statusId: status.id },
		})
	}

	function openDeleteDialog(status: StatusDto) {
		navigate({
			to: "/admin/$spaceSlug/statuses/$statusId/delete",
			params: { spaceSlug, statusId: status.id },
		})
	}

	return { openCreateDialog, openEditDialog, openDeleteDialog }
}
