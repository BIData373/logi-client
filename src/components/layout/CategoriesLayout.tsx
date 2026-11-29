import { useNavigate } from "@tanstack/react-router"
import { useGetAllCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { CategoryChip } from "../logi/CategoryChip"

export default function CategoriesLayout() {
	const navigate = useNavigate()
	const { data: categories = [], isLoading } = useGetAllCategories()

	function handleSelectCategory(category: CategoryWithImageDto) {
		navigate({ to: "/", search: { category: category.id } })
	}

	if (isLoading) {
		return null
	}

	return (
		<div className="flex flex-wrap gap-3 h-full justify-center items-center content-center">
			{categories.map((category) => (
				<CategoryChip
					size="lg"
					key={category.id}
					label={category.name}
					imageSrc={category.image.url}
					onClick={() => handleSelectCategory(category)}
				/>
			))}
		</div>
	)
}
