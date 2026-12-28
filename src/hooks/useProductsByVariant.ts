import { useQueries } from "@tanstack/react-query"
import { getGetProductByIdQueryOptions, useGetAllProducts } from "#/api"

// TODO: the server leaves `product` out of an inventory's variants (despite
// its schema), so look each variant's product up from the products' own
// variants. Drop this once the inventory response includes the product.
interface VariantProduct {
	name: string
	imageUrl?: string
}

export function useProductsByVariant() {
	const { data: products = [] } = useGetAllProducts()
	// A plain object, so react-query's structural sharing keeps it referentially
	// stable between renders (the search index depends on that)
	return useQueries({
		queries: products.map(({ id }) => getGetProductByIdQueryOptions({ id })),
		combine: (results) => {
			const products: Record<number, VariantProduct> = {}
			for (const { data: product } of results) {
				for (const variant of product?.variants ?? []) {
					products[variant.id] = {
						name: product?.name ?? "",
						imageUrl: product?.images[0]?.url,
					}
				}
			}
			return products
		},
	})
}
