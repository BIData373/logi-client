import { useNavigate, useSearch } from "@tanstack/react-router"
import { ListFilter } from "lucide-react"
import { useState } from "react"
import type { GroupedBy } from "#/utils/order-grouping"
import ApprovalGroupByDrawer from "./ApprovalGroupByDrawer"
import IconButton from "./IconButton"

export default function ApprovalGroupByButton() {
	const navigate = useNavigate()
	const { groupBy } = useSearch({ from: "/_app/approvals" })
	const [open, setOpen] = useState(false)

	function handleOpen() {
		setOpen(true)
	}

	function handleSelect(value: GroupedBy) {
		navigate({
			to: "/approvals",
			search: { groupBy: value },
			replace: true,
		})
		setOpen(false)
	}

	return (
		<>
			<IconButton icon={ListFilter} aria-label="קבץ לפי" onClick={handleOpen} />
			<ApprovalGroupByDrawer
				open={open}
				onOpenChange={setOpen}
				value={groupBy}
				onSelect={handleSelect}
			/>
		</>
	)
}
