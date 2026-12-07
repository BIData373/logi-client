import { createFileRoute, notFound } from "@tanstack/react-router"
import { ClipboardCheck } from "lucide-react"
import { z } from "zod"
import { CAN_APPROVE_ORDERS } from "#/components/admin/current-user"
import ApprovalsLayout from "#/components/layout/ApprovalsLayout"
import ApprovalGroupByButton from "#/components/logi/ApprovalGroupByButton"
import { GROUPED_BY_OPTIONS } from "#/utils/order-grouping"
import { pageTitle } from "#/utils/page-title"

const ApprovalsSearchParamsSchema = z.object({
	groupBy: z.enum(GROUPED_BY_OPTIONS).default("product"),
})

const staticData = {
	label: "אישור הזמנות",
	icon: ClipboardCheck,
	HeaderAction: ApprovalGroupByButton,
}

export const Route = createFileRoute("/_app/approvals")({
	staticData,
	component: ApprovalsLayout,
	validateSearch: ApprovalsSearchParamsSchema,
	beforeLoad: () => {
		if (!CAN_APPROVE_ORDERS) {
			throw notFound()
		}
	},
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})
