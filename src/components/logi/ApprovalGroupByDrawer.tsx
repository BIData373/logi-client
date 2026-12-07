import { cn } from "cn"
import {
	Box,
	Calendar,
	Check,
	type LucideIcon,
	Ticket,
	Users,
} from "lucide-react"
import type { GroupedBy } from "#/utils/order-grouping"
import { Button } from "../ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from "../ui/drawer"

interface GroupByOption {
	value: GroupedBy
	label: string
	icon: LucideIcon
}

const OPTIONS: GroupByOption[] = [
	{ value: "created_by", label: "מזמין", icon: Users },
	{ value: "product", label: "סוג מוצר", icon: Box },
	{ value: "order_id", label: "מס' הזמנה", icon: Ticket },
	{ value: "order_date", label: "תאריך הזמנה", icon: Calendar },
]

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
					{OPTIONS.map(({ value: option, label, icon: Icon }) => (
						<button
							key={option}
							type="button"
							aria-pressed={option === value}
							onClick={() => onSelect(option)}
							className={cn(
								"flex h-12 shrink-0 items-center gap-3 rounded-md px-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-ring",
								option === value && "bg-accent font-medium",
							)}
						>
							<Icon
								className="size-[22px] text-muted-foreground"
								strokeWidth={1.75}
							/>
							{label}
							{option === value && (
								<Check
									className="ms-auto size-5 text-primary-strong"
									strokeWidth={2}
								/>
							)}
						</button>
					))}
				</div>
			</DrawerContent>
		</Drawer>
	)
}
