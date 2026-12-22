import { useDisclosure } from "@mantine/hooks"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { ListFilter } from "lucide-react"
import type { GroupedBy } from "#/utils/order-grouping"
import ApprovalGroupByDrawer from "./ApprovalGroupByDrawer"
import IconButton from "./IconButton"

export default function ApprovalGroupByButton() {
	const navigate = useNavigate()
	const { groupBy } = useSearch({ from: "/_app/approvals" })
	const [opened, handlers] = useDisclosure(false)

	function handleSelect(value: GroupedBy) {
		navigate({
			to: "/approvals",
			search: { groupBy: value },
			replace: true,
		})
		handlers.close()
	}

	return (
		<>
			<IconButton
				icon={ListFilter}
				aria-label="קבץ לפי"
				onClick={handlers.open}
			/>
			<ApprovalGroupByDrawer
				open={opened}
				onOpenChange={handlers.set}
				value={groupBy}
				onSelect={handleSelect}
			/>
		</>
	)
}
