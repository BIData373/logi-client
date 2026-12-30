import { createFileRoute } from "@tanstack/react-router"
import { ShieldCheck } from "lucide-react"
import PermissionsAdminLayout from "#/components/admin/permissions/PermissionsAdminLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "הרשאות", icon: ShieldCheck }

export const Route = createFileRoute("/admin/$spaceSlug/permissions")({
	staticData,
	component: PermissionsAdminLayout,
	head: () => ({ meta: [{ title: pageTitle(`ניהול ${staticData.label}`) }] }),
})
