import { cn } from "cn"
import { Check, X } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "#/components/ui/button"
import { Card } from "#/components/ui/card"
import { Separator } from "#/components/ui/separator"
import { OrderLineItem, type OrderLineItemProps } from "./OrderLineItem"

interface ApprovalItemProps {
	item: OrderLineItemProps
	details?: ReactNode
	onApprove?(): void
	onReject?(): void
	approveLabel?: string
	rejectLabel?: string
	className?: string
}

export function ApprovalItem({
	item,
	details,
	onApprove,
	onReject,
	approveLabel = "אישור",
	rejectLabel = "דחה",
	className,
}: ApprovalItemProps) {
	return (
		<Card className={cn(className)}>
			<div className="flex flex-col gap-3 p-4">
				<OrderLineItem {...item} />
				{details}
			</div>
			<Separator />
			<div className="grid grid-cols-2 gap-3 p-4">
				<Button variant="destructive-soft" onClick={onReject}>
					<X strokeWidth={2} />
					{rejectLabel}
				</Button>
				<Button variant="success" onClick={onApprove}>
					<Check strokeWidth={2} />
					{approveLabel}
				</Button>
			</div>
		</Card>
	)
}
