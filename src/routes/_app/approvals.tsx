import { createFileRoute, notFound } from "@tanstack/react-router"
import { ClipboardCheck } from "lucide-react"
import { CAN_APPROVE_ORDERS } from "#/components/admin/current-user"
import ApprovalsLayout from "#/components/layout/ApprovalsLayout"
import { pageTitle } from "#/utils/page-title"

const staticData = { label: "אישור הזמנות", icon: ClipboardCheck }

export const Route = createFileRoute("/_app/approvals")({
	staticData,
	component: ApprovalsLayout,
	beforeLoad: () => {
		if (!CAN_APPROVE_ORDERS) {
			throw notFound()
		}
	},
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})
