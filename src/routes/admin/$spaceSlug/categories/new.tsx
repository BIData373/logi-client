import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { CategoryDialog } from "#/components/admin/categories/CategoryDialog"
import { isBi } from "#/utils/env-utils"

export const Route = createFileRoute("/admin/$spaceSlug/categories/new")({
	beforeLoad: ({ params }) => {
		if (!isBi()) {
			throw redirect({ to: "/admin/$spaceSlug/categories", params })
		}
	},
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
