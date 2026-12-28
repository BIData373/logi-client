import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useListCategories } from "#/api"
import { CategoryDialog } from "#/components/admin/categories/CategoryDialog"
import { requireBi } from "#/utils/bi-guard"

export const Route = createFileRoute(
	"/admin/$spaceSlug/categories/$categoryId/",
)({
	beforeLoad: requireBi("/admin/$spaceSlug/categories"),
	component: EditCategory,
})

function EditCategory() {
	const { spaceSlug, categoryId } = Route.useParams()
	// TODO: fetch the category by id once the backend has get category by id
	const { data: categories = [] } = useListCategories()
	const navigate = useNavigate()

	const category = categories.find(({ id }) => id === categoryId)

	function handleClose() {
		navigate({ to: "/admin/$spaceSlug/categories", params: { spaceSlug } })
	}

	return (
		category && <CategoryDialog category={category} onClose={handleClose} />
	)
}
