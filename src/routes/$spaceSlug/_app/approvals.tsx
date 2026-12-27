import { createFileRoute } from "@tanstack/react-router"
import { ClipboardCheck } from "lucide-react"
import { z } from "zod"
import ApprovalsLayout from "#/components/layout/ApprovalsLayout"
import NotFoundLayout from "#/components/layout/NotFoundLayout"
import ApprovalGroupByButton from "#/components/logi/ApprovalGroupByButton"
import { useCanApproveOrders } from "#/hooks/useCanApproveOrders"
import { GroupedBy } from "#/utils/order-grouping"
import { pageTitle } from "#/utils/page-title"

const ApprovalsSearchParamsSchema = z.object({
	groupBy: z.enum(GroupedBy).default(GroupedBy.PRODUCT),
})

const staticData = {
	label: "אישור הזמנות",
	icon: ClipboardCheck,
	HeaderAction: ApprovalGroupByButton,
}

export const Route = createFileRoute("/$spaceSlug/_app/approvals")({
	staticData,
	component: ApprovalsPage,
	validateSearch: ApprovalsSearchParamsSchema,
	head: () => ({
		meta: [{ title: pageTitle(staticData.label) }],
	}),
})

function ApprovalsPage() {
	const canApprove = useCanApproveOrders()

	return canApprove ? <ApprovalsLayout /> : <NotFoundLayout />
}
