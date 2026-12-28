import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { CategoryDialog } from "#/components/admin/categories/CategoryDialog"
import { requireBi } from "#/utils/bi-guard"

export const Route = createFileRoute("/admin/$spaceSlug/categories/new")({
	beforeLoad: requireBi("/admin/$spaceSlug/categories"),
	component: NewCategory,
})

function NewCategory() {
	const { spaceSlug } = Route.useParams()
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/categories", params: { spaceSlug } })
	}

	return <CategoryDialog onClose={handleClose} />
}
