import { UserPlus } from "lucide-react"
import { useState } from "react"
import type { UserDto } from "#/api/model"
import { useAllUsers } from "#/hooks/usePermissions"
import { Button } from "../../ui/button"
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
} from "../../ui/combobox"
import { PermissionSelect } from "./PermissionSelect"
import { type PermissionDto, PermissionType } from "#/mocks/permissions"

interface AddPermissionBarProps {
	permissions: PermissionDto[]
	currentUsername: string
	disabled?: boolean
	onSubmit(user: UserDto, type: PermissionType): void
}

function userToString(user: UserDto) {
	return `${user.name} (${user.username})`
}

function filterUser(user: UserDto, query: string) {
	const q = query.trim().toLowerCase()
	return [user.name, user.username, user.email].some((field) =>
		field.toLowerCase().includes(q),
	)
}

export function AddPermissionBar({
	permissions,
	currentUsername,
	disabled,
	onSubmit,
}: AddPermissionBarProps) {
	function findPermission(user: UserDto | null) {
		return permissions.find((p) => p.user.username === user?.username)
	}

	function handleUserChange(user: UserDto | null) {
		setSelectedUser(user)
		const userPermission = findPermission(user)
		setType(userPermission?.type ?? PermissionType.MEMBER)
	}

	function handleSubmit() {
		if (!selectedUser) {
			return
		}
		onSubmit(selectedUser, type)
		handleUserChange(null)
	}

	const { data: users = [] } = useAllUsers()
	const [selectedUser, setSelectedUser] = useState<UserDto | null>(null)
	const [type, setType] = useState<PermissionType>(PermissionType.MEMBER)
	const existing = findPermission(selectedUser)
	const isSelf = selectedUser?.username === currentUsername
	const isAddButtonDisabled =
		disabled || !selectedUser || isSelf || existing?.type === type

	return (
		<div className="flex items-center gap-2">
			<Combobox
				items={users}
				value={selectedUser}
				onValueChange={handleUserChange}
				itemToStringLabel={userToString}
				isItemEqualToValue={(a, b) => a.username === b.username}
				filter={filterUser}
			>
				<ComboboxInput
					showClear={!!selectedUser}
					showTrigger={!selectedUser}
					placeholder="חיפוש לפי שם / שם משתמש / אימייל"
					className="h-10 flex-1 rounded-md bg-card"
				/>
				<ComboboxContent>
					<ComboboxEmpty>לא נמצאו משתמשים</ComboboxEmpty>
					<ComboboxList>
						{(user: UserDto) => (
							<ComboboxItem key={user.username} value={user}>
								<div className="flex min-w-0 flex-col">
									<span className="truncate font-medium">{user.name}</span>
									<span className="truncate text-xs text-muted-foreground">
										{user.username} · {user.email}
									</span>
								</div>
							</ComboboxItem>
						)}
					</ComboboxList>
				</ComboboxContent>
			</Combobox>

			<PermissionSelect
				value={type}
				disabled={!selectedUser || isSelf}
				onChange={setType}
			/>

			<Button disabled={isAddButtonDisabled} onClick={handleSubmit}>
				{existing ? (
					"עדכון"
				) : (
					<>
						<UserPlus />
						הוספה
					</>
				)}
			</Button>
		</div>
	)
}
