import { countBy } from "lodash"
import { useState } from "react"
import { useGetCurrentUser } from "#/api"
import type { PermissionType } from "#/api/model"
import { Badge } from "#/components/ui/badge"
import { usePermissions } from "#/hooks/usePermissions"
import { useAppSpace } from "#/hooks/useSpace"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { AddPermissionBar } from "./AddPermissionBar"
import { PERMISSION_LABELS, PERMISSION_TYPES } from "./permission-labels"
import { UserPermissionRow } from "./UserPermissionRow"

const ALL_TAB = "ALL"
type PermissionsTab = typeof ALL_TAB | PermissionType
const TABS: PermissionsTab[] = [ALL_TAB, ...PERMISSION_TYPES]

function isPermissionsTab(value: unknown): value is PermissionsTab {
	return TABS.some((tab) => tab === value)
}

export default function PermissionsAdminLayout() {
	const {
		space: { id: spaceId },
	} = useAppSpace()
	const {
		permissions,
		isLoading,
		error,
		isPending,
		grantPermission,
		revokePermission,
	} = usePermissions(spaceId)
	const { data: currentUser } = useGetCurrentUser()
	const [activeTab, setActiveTab] = useState<PermissionsTab>(ALL_TAB)

	const visiblePermissions = permissions.filter(
		(p) => activeTab === ALL_TAB || p.type === activeTab,
	)

	const permissionCounts = countBy(permissions, "type")

	return (
		<>
			<PageHeader
				title="הרשאות"
				description="חבר יכול לבצע הזמנות, גורם מאשר מאשר את הזמנות החברים, ומנהל יכול להעניק כל הרשאה לכל משתמש"
			/>

			<div className="flex min-h-0 max-w-3xl flex-1 flex-col gap-4">
				<AddPermissionBar
					permissions={permissions}
					currentUsername={currentUser?.username}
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
					onValueChange={(tab) => {
						if (isPermissionsTab(tab)) {
							setActiveTab(tab)
						}
					}}
				>
					<TabsList className="w-fit">
						<TabsTrigger value={ALL_TAB}>
							הכל
							<Badge variant="secondary">{permissions.length}</Badge>
						</TabsTrigger>
						{PERMISSION_TYPES.map((type) => (
							<TabsTrigger key={type} value={type}>
								{PERMISSION_LABELS[type].plural}
								<Badge variant="secondary">{permissionCounts[type] ?? 0}</Badge>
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
									isCurrentUser={
										permission.user.username === currentUser?.username
									}
									disabled={isPending}
									onTypeChange={(type) =>
										grantPermission(permission.user, type)
									}
									onDelete={() => revokePermission(permission.user)}
								/>
							))}
						</ul>
					)}
				</Card>
			</div>
		</>
	)
}
