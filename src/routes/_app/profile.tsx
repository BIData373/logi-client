import { createFileRoute } from "@tanstack/react-router"
import { pageLabel, pageTitle } from "#/consts/pages"

export const Route = createFileRoute("/_app/profile")({
	component: ProfileLayout,
	staticData: { title: pageLabel("/profile") },
	head: () => ({ meta: [{ title: pageTitle("/profile") }] }),
})

function ProfileLayout() {
	return <div></div>
}
