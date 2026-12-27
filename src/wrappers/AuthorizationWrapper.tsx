import type { PropsWithChildren } from "react"
import type { PermissionType, SpaceWithPermissionDto } from "#/api/model"
import { isPermitted } from "#/utils/permissions"

interface AuthorizationWrapperProps extends PropsWithChildren {
	type: PermissionType
	permission: SpaceWithPermissionDto["permissionType"]
}

/** Renders its children only for users holding the permission in the space. */
export function AuthorizationWrapper({
	type,
	permission,
	children,
}: AuthorizationWrapperProps) {
	if (!isPermitted(type, permission)) {
		return (
			<p className="p-12 text-center text-muted-foreground">
				אין לך הרשאה לצפות בדף זה
			</p>
		)
	}

	return children
}
