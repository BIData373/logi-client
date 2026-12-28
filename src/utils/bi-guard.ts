import { redirect } from "@tanstack/react-router"
import { isBi } from "./env-utils"

/** A `beforeLoad` that sends users who aren't BI to the space's products. */
export function requireBi({ params }: { params: { spaceSlug: string } }) {
	if (!isBi()) {
		throw redirect({
			to: "/admin/$spaceSlug/products",
			params: { spaceSlug: params.spaceSlug },
		})
	}
}
