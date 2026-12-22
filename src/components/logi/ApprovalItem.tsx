import { Check, X } from "lucide-react"
import type { ReactNode } from "react"
import type { VariantDto } from "#/api/model"
import { Button } from "#/components/ui/button"
import { Card } from "#/components/ui/card"
import { Separator } from "#/components/ui/separator"
import { OrderLineItem } from "./OrderLineItem"

interface ApprovalItemProps {
	variant: VariantDto
	quantity: number
	details?: ReactNode
	onApprove?(): void
	onReject?(): void
	disabled?: boolean
	className?: string
}

export function ApprovalItem({
	variant,
	quantity,
	details,
	onApprove,
	onReject,
	disabled,
	className,
}: ApprovalItemProps) {
	return (
		<Card className={className}>
			<div className="flex flex-col gap-3 p-4">
				<OrderLineItem variant={variant} quantity={quantity} />
				{details}
			</div>
			<Separator />
			<div className="grid grid-cols-2 gap-3 p-4">
				<Button
					variant="destructive-soft"
					disabled={disabled}
					onClick={onReject}
				>
					<X strokeWidth={2} />
					דחה
				</Button>
				<Button variant="success" disabled={disabled} onClick={onApprove}>
					<Check strokeWidth={2} />
					אישור
				</Button>
			</div>
		</Card>
	)
}
