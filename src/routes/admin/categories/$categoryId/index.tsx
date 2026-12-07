import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useGetAllCategories } from "#/api"
import { CategoryDialog } from "#/components/admin/categories/CategoryDialog"

export const Route = createFileRoute("/admin/categories/$categoryId/")({
	component: EditCategory,
})

function EditCategory() {
	const { categoryId } = Route.useParams()
	// TODO: fetch the category by id once the backend has get category by id
	const { data: categories = [] } = useGetAllCategories()
	const navigate = useNavigate()

	const category = categories.find(({ id }) => id === categoryId)

	function handleClose() {
		navigate({ to: "/admin/categories" })
	}

	return (
		category && <CategoryDialog category={category} onClose={handleClose} />
	)
}
