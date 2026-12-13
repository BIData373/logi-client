import { useNavigate, useSearch } from "@tanstack/react-router"
import type { IFuseOptions } from "fuse.js"
import { useState } from "react"
import { useGetAllCategories, useGetAllProducts } from "#/api"
import type { CategoryWithImageDto, ProductDto } from "#/api/model"
import { useFuse } from "#/hooks/useFuse"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { CategoryChip } from "../logi/CategoryChip"
import { ProductCard } from "../logi/ProductCard"
import { SearchBar } from "../logi/SearchBar"

const VISIBLE_CATEGORIES_COUNT = 3
const FUSE_OPTIONS = {
	keys: ["name"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<ProductDto>

export default function AllProductsLayout() {
	const navigate = useNavigate()
	const { category: activeCategory } = useSearch({
		from: "/_app/_all-products",
	})
	const [query, setQuery] = useState("")

	const { data: categories = [] } = useGetAllCategories()

	// TODO Filter for only products in the current workspace, when workspaces exist
	//
	// TODO Also filter products by current selected category when backend includes category in productDto
	const { data: allProducts = [] } = useGetAllProducts()
	const filteredProducts = useFuse(allProducts, query, FUSE_OPTIONS)

	function handleMoveToProductPage(productId: number) {
		navigate({
			to: `/products/$productId`,
			params: {
				productId,
			},
		})
	}

	function handleMoveToCategoriesPage() {
		navigate({
			to: "/categories",
		})
	}

	function handleChangeActiveCategory(category: CategoryWithImageDto) {
		navigate({
			to: "/",
			search: {
				category: activeCategory === category.id ? undefined : category.id,
			},
			replace: true,
		})
	}

	return (
		<div className="flex flex-col gap-4 p-4">
			<SearchBar value={query} placeholder="חפש מוצר..." onChange={setQuery} />
			<div className="flex gap-2">
				{categories.slice(0, VISIBLE_CATEGORIES_COUNT).map((category) => (
					<CategoryChip
						key={category.id}
						label={category.name}
						imageSrc={category.image.url}
						onClick={() => handleChangeActiveCategory(category)}
						active={activeCategory === category.id}
					/>
				))}
				<CategoryChip
					plus
					label="עוד..."
					onClick={handleMoveToCategoriesPage}
				/>
			</div>
			<h2 className="font-semibold text-[24px]">קטלוג המוצרים</h2>
			<div className="grid grid-cols-2 gap-4">
				{filteredProducts.map((product) => (
					<ProductCard
						key={product.id}
						product={product}
						onClick={() => handleMoveToProductPage(product.id)}
					/>
				))}
			</div>
		</div>
	)
}
