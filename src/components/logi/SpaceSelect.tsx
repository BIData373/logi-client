import { cn } from "cn"
import { useListSpaces } from "#/api"
import type { PermissionType } from "#/api/model"
import { isPermitted } from "#/utils/permissions"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../ui/select"

interface SpaceSelectProps {
	value: string
	/** Only spaces where the user holds at least this permission are offered */
	requiredPermission: PermissionType
	className?: string
	onSelect(spaceSlug: string): void
}

export function SpaceSelect({
	value,
	requiredPermission,
	className,
	onSelect,
}: SpaceSelectProps) {
	const { data: spaces = [] } = useListSpaces()
	// Every space, so the current one has a label even when it isn't offered
	const items = spaces.map(({ urlName, name }) => ({
		value: urlName,
		label: name,
	}))
	const options = spaces.filter(({ permissionType }) =>
		isPermitted(requiredPermission, permissionType),
	)

	function handleChange(spaceSlug: string | null) {
		if (!spaceSlug || spaceSlug === value) {
			return
		}
		onSelect(spaceSlug)
	}

	return (
		<Select items={items} value={value} onValueChange={handleChange}>
			<SelectTrigger aria-label="סביבה" className={cn("h-10", className)}>
				<SelectValue />
			</SelectTrigger>
			<SelectContent alignItemWithTrigger={false}>
				{options.map(({ urlName, name }) => (
					<SelectItem key={urlName} value={urlName}>
						{name}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
