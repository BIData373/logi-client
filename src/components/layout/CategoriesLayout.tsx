import { useNavigate } from "@tanstack/react-router"
import { useListCategories } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { useAppSpace } from "#/hooks/useSpace"
import { CategoryChip } from "../logi/CategoryChip"

export default function CategoriesLayout() {
	const navigate = useNavigate()
	const { urlName: spaceSlug } = useAppSpace()
	const { data: categories = [], isLoading } = useListCategories()

	function handleSelectCategory(category: CategoryWithImageDto) {
		navigate({
			to: "/$spaceSlug",
			params: { spaceSlug },
			search: { category: category.id },
		})
	}

	return (
		!isLoading && (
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
	)
}
