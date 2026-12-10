import { cn } from "cn"
import { Trash2 } from "lucide-react"
import type { PermissionDto, PermissionType } from "#/mocks/permissions"
import { Badge } from "../../ui/badge"
import { Button } from "../../ui/button"
import { PermissionSelect } from "./PermissionSelect"

interface UserPermissionRowProps {
	permission: PermissionDto
	isCurrentUser: boolean
	disabled?: boolean
	onTypeChange(permission: PermissionDto, type: PermissionType): void
	onDelete(permission: PermissionDto): void
}

export function UserPermissionRow({
	permission,
	isCurrentUser,
	disabled,
	onTypeChange,
	onDelete,
}: UserPermissionRowProps) {
	const { user, type } = permission
	const locked = isCurrentUser || disabled

	return (
		<li className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0">
			<span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft font-semibold text-primary-strong">
				{user.name.charAt(0)}
			</span>
			<div className="flex min-w-0 flex-1 flex-col gap-0.5">
				<div className="flex items-center gap-2">
					<span className="truncate font-medium" title={user.name}>
						{user.name}
					</span>
					<span className="truncate text-sm text-muted-foreground" dir="ltr">
						{user.username}
					</span>
					{isCurrentUser && <Badge variant="secondary">אני</Badge>}
				</div>
				<span
					className="truncate text-sm text-muted-foreground"
					title={user.email}
				>
					{user.email}
				</span>
			</div>
			<PermissionSelect
				value={type}
				disabled={locked}
				onChange={(t) => onTypeChange(permission, t)}
			/>
			<Button
				variant="destructive-soft"
				size="icon-sm"
				aria-label="הסרת הרשאות"
				title="הסרת הרשאות"
				disabled={locked}
				className={cn(isCurrentUser && "invisible")}
				onClick={() => onDelete(permission)}
			>
				<Trash2 />
			</Button>
		</li>
	)
}
