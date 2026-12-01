import { createFileRoute } from "@tanstack/react-router"
import { User } from "lucide-react"
import { pageTitle } from "#/utils/page-title"

export const Route = createFileRoute("/_app/profile")({
	staticData: { label: "האיזור האישי", icon: User },
	component: ProfileLayout,
	head: () => ({
		meta: [{ title: pageTitle({ label: "האיזור האישי", icon: User }.label) }],
	}),
})

function ProfileLayout() {
	return <div></div>
}
