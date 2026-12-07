import { Calendar, Ticket, User } from "lucide-react"
import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "../ui/accordion"
import { InfoRow } from "./InfoRow"
import type { ReactNode } from "react"
import { Card } from "../ui/card"

type GroupedBy = "order_id" | "product" | "created_by"
interface ApprovalItemGroupProps {
	groupedBy: GroupedBy
	children: ReactNode
}

export default function ApprovalItemGroup({
	children,
	groupedBy,
}: ApprovalItemGroupProps) {
	return (
		<AccordionItem>
			<AccordionTrigger>
				<InfoRow primary icon={Ticket} className="text-lg">
					מספר הזמנה: 23371
				</InfoRow>
			</AccordionTrigger>
			<AccordionContent>
				<Card className="p-4 flex flex-col gap-2">
					<InfoRow icon={Calendar}>תאריך הזמנה: 25/11/2023</InfoRow>
					<InfoRow icon={User}>המזנה בעבור: רותם לוגסי</InfoRow>
					<div className="flex flex-col gap-2">{children}</div>
				</Card>
			</AccordionContent>
		</AccordionItem>
	)
}
