import { useDisclosure } from "@mantine/hooks"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { ListFilter } from "lucide-react"
import { useAppSpace } from "#/hooks/useSpace"
import type { GroupedBy } from "#/utils/order-grouping"
import ApprovalGroupByDrawer from "./ApprovalGroupByDrawer"
import IconButton from "./IconButton"

export default function ApprovalGroupByButton() {
	const navigate = useNavigate()
	const { urlName: spaceSlug } = useAppSpace()
	const { groupBy } = useSearch({ from: "/$spaceSlug/_app/approvals" })
	const [opened, handlers] = useDisclosure(false)

	function handleSelect(value: GroupedBy) {
		navigate({
			to: "/$spaceSlug/approvals",
			params: { spaceSlug },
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
