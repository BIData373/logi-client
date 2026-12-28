import { redirect } from "@tanstack/react-router"
import { isBi } from "./env-utils"

type BiListRoute = "/admin/$spaceSlug/products" | "/admin/$spaceSlug/categories"

/** A `beforeLoad` that sends users who aren't BI back to the list page. */
export function requireBi(to: BiListRoute) {
	return ({ params }: { params: { spaceSlug: string } }) => {
		if (!isBi()) {
			throw redirect({ to, params: { spaceSlug: params.spaceSlug } })
		}
	}
}
