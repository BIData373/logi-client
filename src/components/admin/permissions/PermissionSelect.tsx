import { cn } from "cn"
import type { PermissionType } from "#/mocks/permissions"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../ui/select"
import { PERMISSION_SELECT_ITEMS } from "./permission-labels"

interface PermissionSelectProps {
	value: PermissionType
	disabled?: boolean
	className?: string
	onChange(type: PermissionType): void
}

export function PermissionSelect({
	value,
	disabled,
	className,
	onChange,
}: PermissionSelectProps) {
	return (
		<Select
			items={PERMISSION_SELECT_ITEMS}
			value={value}
			disabled={disabled}
			onValueChange={(type) => type && onChange(type)}
		>
			<SelectTrigger
				aria-label="סוג הרשאה"
				className={cn("h-10! w-36 rounded-md ps-3 pe-2.5", className)}
			>
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="p-1">
				{PERMISSION_SELECT_ITEMS.map(({ value, label }) => (
					<SelectItem key={value} value={value} className="py-2 ps-2.5">
						{label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
