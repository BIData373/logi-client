import { createFileRoute } from "@tanstack/react-router"
import { User } from "lucide-react"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "האיזור האישי", icon: User }

export const Route = createFileRoute("/$spaceSlug/_app/profile")({
	staticData,
	component: ProfileLayout,
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})

function ProfileLayout() {
	return <div></div>
}
