import { cn } from "cn"
import { Trash2 } from "lucide-react"
import { Badge } from "../../ui/badge"
import { Button } from "../../ui/button"
import { PermissionSelect } from "./PermissionSelect"
import type { PermissionDto, PermissionType } from "#/mocks/permissions"

interface UserPermissionRowProps {
	permission: PermissionDto
	isCurrentUser: boolean
	disabled?: boolean
	onTypeChange(type: PermissionType): void
	onDelete(): void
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
				onChange={onTypeChange}
			/>
			<Button
				variant="destructive-soft"
				size="icon-sm"
				aria-label="הסרת הרשאות"
				title="הסרת הרשאות"
				disabled={locked}
				className={cn(isCurrentUser && "invisible")}
				onClick={onDelete}
			>
				<Trash2 />
			</Button>
		</li>
	)
}
