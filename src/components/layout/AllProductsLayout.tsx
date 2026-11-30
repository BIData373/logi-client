import { useNavigate, useSearch } from "@tanstack/react-router"
import { Search } from "lucide-react"
import { type ChangeEvent, useState } from "react"
import { useGetAllCategories, useGetAllProducts } from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { useFuse } from "#/hooks/useFuse"
import { CategoryChip } from "../logi/CategoryChip"
import { ProductCard } from "../logi/ProductCard"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"

const VISIBLE_CATEGORIES_COUNT = 3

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
	const filteredProducts = useFuse(allProducts, query, {
		keys: ["name"],
		threshold: 0.35,
	})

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

	function handleOnSearchChange(e: ChangeEvent<HTMLInputElement>) {
		setQuery(e.target.value)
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
			<InputGroup className="bg-card">
				<InputGroupInput
					placeholder="חפש מוצר..."
					value={query}
					onChange={handleOnSearchChange}
				/>
				<InputGroupAddon>
					<Search />
				</InputGroupAddon>
			</InputGroup>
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
