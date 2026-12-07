import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { CategoryDialog } from "#/components/admin/categories/CategoryDialog"

export const Route = createFileRoute("/admin/categories/new")({
	component: NewCategory,
})

function NewCategory() {
	const navigate = useNavigate()

	function handleClose() {
		navigate({ to: "/admin/categories" })
	}

	return <CategoryDialog onClose={handleClose} />
}
