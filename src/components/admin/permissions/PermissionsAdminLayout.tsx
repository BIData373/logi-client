import { useMemo, useState } from "react"
import { usePermissions } from "#/hooks/usePermissions"
import type { PermissionDto, PermissionType } from "#/mocks/permissions"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs"
import { CURRENT_USERNAME, CURRENT_WORKSPACE_ID } from "../current-user"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { AddPermissionBar } from "./AddPermissionBar"
import {
	PERMISSION_ORDER,
	PERMISSION_PLURAL_LABEL,
	PERMISSION_TYPES,
} from "./permission-labels"
import { UserPermissionRow } from "./UserPermissionRow"

const ALL_TAB = "ALL"
type PermissionsTab = typeof ALL_TAB | PermissionType

function sortPermissions(a: PermissionDto, b: PermissionDto) {
	return (
		PERMISSION_ORDER[a.type] - PERMISSION_ORDER[b.type] ||
		a.user.name.localeCompare(b.user.name, "he")
	)
}

export default function PermissionsAdminLayout() {
	const {
		permissions,
		isLoading,
		error,
		isPending,
		grantPermission,
		revokePermission,
	} = usePermissions(CURRENT_WORKSPACE_ID)
	const [activeTab, setActiveTab] = useState<PermissionsTab>(ALL_TAB)

	const visiblePermissions = useMemo(
		() =>
			permissions
				.filter((p) => activeTab === ALL_TAB || p.type === activeTab)
				.sort(sortPermissions),
		[permissions, activeTab],
	)

	function countOf(type: PermissionType) {
		return permissions.filter((p) => p.type === type).length
	}

	return (
		<>
			<PageHeader
				title="הרשאות"
				description="חבר יכול לבצע הזמנות, גורם מאשר מאשר את הזמנות החברים, ומנהל יכול להעניק כל הרשאה לכל משתמש"
			/>

			<div className="flex min-h-0 max-w-3xl flex-1 flex-col gap-4">
				<AddPermissionBar
					permissions={permissions}
					currentUsername={CURRENT_USERNAME}
					disabled={isPending}
					onSubmit={grantPermission}
				/>

				{error && (
					<p className="text-sm text-destructive-strong">
						{getErrorMessage(error)}
					</p>
				)}

				<Tabs
					value={activeTab}
					onValueChange={(tab) => setActiveTab(tab as PermissionsTab)}
				>
					<TabsList className="w-fit">
						<TabsTrigger value={ALL_TAB}>
							הכל
							<TabCount count={permissions.length} />
						</TabsTrigger>
						{PERMISSION_TYPES.map((type) => (
							<TabsTrigger key={type} value={type}>
								{PERMISSION_PLURAL_LABEL[type]}
								<TabCount count={countOf(type)} />
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>

				<Card className="min-h-0">
					{isLoading ? (
						<div className="flex justify-center p-12">
							<Spinner className="size-6" />
						</div>
					) : visiblePermissions.length === 0 ? (
						<p className="p-12 text-center text-muted-foreground">
							לא נמצאו משתמשים
						</p>
					) : (
						<ul className="min-h-0 flex-1 overflow-y-auto">
							{visiblePermissions.map((permission) => (
								<UserPermissionRow
									key={permission.user.username}
									permission={permission}
									isCurrentUser={permission.user.username === CURRENT_USERNAME}
									disabled={isPending}
									onTypeChange={(p, type) => grantPermission(p.user, type)}
									onDelete={(p) => revokePermission(p.user)}
								/>
							))}
						</ul>
					)}
				</Card>
			</div>
		</>
	)
}

function TabCount({ count }: { count: number }) {
	return (
		<span className="rounded-full bg-secondary px-1.5 text-xs text-muted-foreground">
			{count}
		</span>
	)
}
