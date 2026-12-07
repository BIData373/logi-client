import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useGetAllCategories } from "#/api"
import { DeleteCategoryDialog } from "#/components/admin/categories/DeleteCategoryDialog"

export const Route = createFileRoute("/admin/categories/$categoryId/delete")({
	component: DeleteCategory,
})

function DeleteCategory() {
	const { categoryId } = Route.useParams()
	const { data: categories = [] } = useGetAllCategories()
	const navigate = useNavigate()

	const category = categories.find(({ id }) => id === categoryId)

	function handleClose() {
		navigate({ to: "/admin/categories" })
	}

	return (
		category && (
			<DeleteCategoryDialog category={category} onClose={handleClose} />
		)
	)
}
