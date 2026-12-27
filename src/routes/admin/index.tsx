import { createFileRoute } from "@tanstack/react-router"
import SpacePickerLayout from "#/components/layout/SpacePickerLayout"
import { pageTitle } from "#/utils/page-title"

export const Route = createFileRoute("/admin/")({
	component: SpacePickerLayout,
	head: () => ({ meta: [{ title: pageTitle("ניהול") }] }),
})
