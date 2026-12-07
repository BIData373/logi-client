import { Ticket } from "lucide-react"
import { Accordion, AccordionItem, AccordionTrigger } from "../ui/accordion"
import { InfoRow } from "./InfoRow"

type GroupedBy = "order_id" | "product" | "created_by"
interface ApprovalItemGroupProps {
	groupedBy: GroupedBy
}

export default function ApprovalItemGroup({
	groupedBy,
}: ApprovalItemGroupProps) {
	return (
		<AccordionItem>
			<AccordionTrigger>
				<InfoRow primary icon={Ticket}>
					מספר הזמנה
				</InfoRow>
			</AccordionTrigger>
		</AccordionItem>
	)
}
