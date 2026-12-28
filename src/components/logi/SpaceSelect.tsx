import { cn } from "cn"
import type { SpaceWithPermissionDto } from "#/api/model"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../ui/select"

interface SpaceSelectProps {
	value: string
	spaces: SpaceWithPermissionDto[]
	className?: string
	onSelect(spaceSlug: string): void
}

export function SpaceSelect({
	value,
	spaces,
	className,
	onSelect,
}: SpaceSelectProps) {
	const items = spaces.map(({ urlName, name }) => ({
		value: urlName,
		label: name,
	}))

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
				{items.map((item) => (
					<SelectItem key={item.value} value={item.value}>
						{item.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
