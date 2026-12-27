import { createFileRoute } from "@tanstack/react-router"
import { Tags } from "lucide-react"
import StatusesAdminLayout from "#/components/admin/statuses/StatusesAdminLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "סטטוסים", icon: Tags }

export const Route = createFileRoute("/admin/$spaceSlug/statuses")({
	staticData,
	component: StatusesAdminLayout,
	head: () => ({ meta: [{ title: pageTitle(`ניהול ${staticData.label}`) }] }),
})
