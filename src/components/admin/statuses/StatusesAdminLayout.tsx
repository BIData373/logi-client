import type { IFuseOptions } from "fuse.js"
import { useListStatuses } from "#/api"
import type { StatusDto } from "#/api/model"
import { useCurrentSpace } from "#/hooks/useSpace"
import { useStatusActions } from "#/hooks/useStatusActions"
import { FUSE_THRESHOLD } from "#/utils/fuse-utils"
import { Card } from "../../ui/card"
import { AdminListLayout } from "../AdminListLayout"
import { StatusesTable } from "./StatusesTable"

const FUSE_OPTIONS = {
	keys: ["label"],
	threshold: FUSE_THRESHOLD,
} satisfies IFuseOptions<StatusDto>

export default function StatusesAdminLayout() {
	const space = useCurrentSpace()
	const {
		data: statuses = [],
		isLoading,
		error,
	} = useListStatuses({ spaceId: space.id })
	const { openCreateDialog, openEditDialog, openDeleteDialog } =
		useStatusActions()

	return (
		<AdminListLayout
			title="סטטוסים"
			description="פריטים חדשים מקבלים את סטטוס ברירת המחדל, ואישור מעביר אותם לסטטוס הבא ברשימה"
			createLabel="סטטוס חדש"
			searchPlaceholder="חיפוש סטטוס..."
			emptyMessage="אין סטטוסים עדיין"
			items={statuses}
			isLoading={isLoading}
			error={error}
			fuseOptions={FUSE_OPTIONS}
			onCreate={openCreateDialog}
			renderTable={(filtered) => (
				<Card className="min-h-0">
					<StatusesTable
						statuses={filtered}
						onEdit={openEditDialog}
						onDelete={openDeleteDialog}
					/>
				</Card>
			)}
		/>
	)
}
