import { getRouteApi } from "@tanstack/react-router"
import { Heart, Share } from "lucide-react"
import { useGetProductById } from "#/api"
import { useSelectedVariant } from "#/hooks/useSelectedVariant"
import { useAppSpace } from "#/hooks/useSpace"
import { AddToCartBar } from "../logi/AddToCartBar"
import { Header } from "../logi/Header"
import IconButton from "../logi/IconButton"
import ProductImagesCarousel from "../product/ProductImagesCarousel"
import VariantSelector from "../product/VariantSelector"
import { Badge } from "../ui/badge"
import { Card } from "../ui/card"
import NotFoundLayout from "./NotFoundLayout"

const routeApi = getRouteApi("/$spaceSlug/products/$productId")

export default function ProductLayout() {
	const { productId } = routeApi.useParams()
	const { space } = useAppSpace()
	const { data: product, isError } = useGetProductById(
		{ id: productId },
		{ spaceId: space.id },
		{ query: { retry: false } },
	)
	const { selectedVariant, setVariant } = useSelectedVariant(product?.variants)

	// the space's inventory might not have it
	if (isError) {
		return <NotFoundLayout />
	}

	if (!product) {
		return null
	}

	return (
		<div className="flex flex-col h-screen">
			<Header
				title=""
				variant="back"
				actions={
					<>
						<IconButton icon={Heart} />
						<IconButton icon={Share} />
					</>
				}
			/>
			<ProductImagesCarousel images={product.images} />
			<main className="flex flex-col flex-1 overflow-scroll">
				<div className="p-3 flex flex-col gap-2">
					<div className="flex justify-between">
						<h1 className="text-[28px] font-bold">{product.name}</h1>
						<Badge className="bg-green-100 text-green-800 text-[13px]">
							ציוד לפרט
						</Badge>
					</div>
					<h2 className="font-semibold text-[20px]">דגמים</h2>
					<VariantSelector
						variants={product.variants}
						selectedId={selectedVariant?.id}
						onSelect={setVariant}
					/>
					<Card className="p-3" flat>
						<h3 className="font-semibold text-[16px]">פרטים על המוצר</h3>
						<div className="flex text-[14px]">
							<p>{product.description}</p>
						</div>
					</Card>
				</div>
			</main>
			<AddToCartBar variantId={selectedVariant.id} />
		</div>
	)
}
