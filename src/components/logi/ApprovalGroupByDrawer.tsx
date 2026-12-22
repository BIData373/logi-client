import {
	GROUP_BY_CONFIG,
	GROUPED_BY_OPTIONS,
	type GroupedBy,
} from "#/utils/order-grouping"
import GroupByOption from "../logi/GroupByOption"
import { Button } from "../ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from "../ui/drawer"

interface ApprovalGroupByDrawerProps {
	open: boolean
	onOpenChange(open: boolean): void
	value: GroupedBy
	onSelect(value: GroupedBy): void
}

export default function ApprovalGroupByDrawer({
	open,
	onOpenChange,
	value,
	onSelect,
}: ApprovalGroupByDrawerProps) {
	return (
		<Drawer showSwipeHandle open={open} onOpenChange={onOpenChange}>
			<DrawerContent className="shadow-raised">
				<div className="flex flex-col px-4 pt-2 pb-8" dir="rtl">
					<div className="flex justify-end">
						<DrawerClose render={<Button variant="ghost" size="sm" />}>
							בטל
						</DrawerClose>
					</div>
					<DrawerTitle className="mb-2 px-2 text-lg font-semibold">
						קבץ לפי
					</DrawerTitle>
					{GROUPED_BY_OPTIONS.map((option) => {
						return (
							<GroupByOption
								key={option}
								config={GROUP_BY_CONFIG[option]}
								isSelected={option === value}
								onClick={() => onSelect(option)}
							/>
						)
					})}
				</div>
			</DrawerContent>
		</Drawer>
	)
}
