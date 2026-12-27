import { useNavigate } from "@tanstack/react-router"
import { useListSpaces } from "#/api"
import { useAppSpace } from "#/hooks/useSpace"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../ui/select"

interface SpaceSelectProps {
	onChange?(): void
}

/** Moves between the spaces the user has joined. */
export function SpaceSelect({ onChange }: SpaceSelectProps) {
	const navigate = useNavigate()
	const { space } = useAppSpace()
	const { data: spaces = [] } = useListSpaces()
	const items = spaces
		.filter(({ permissionType }) => permissionType)
		.map(({ urlName, name }) => ({ value: urlName, label: name }))

	function handleChange(spaceSlug: string | null) {
		if (!spaceSlug || spaceSlug === space.urlName) {
			return
		}
		navigate({ to: "/$spaceSlug", params: { spaceSlug } })
		onChange?.()
	}

	return (
		<Select items={items} value={space.urlName} onValueChange={handleChange}>
			<SelectTrigger aria-label="סביבה" className="h-10 min-w-0 flex-1">
				<SelectValue />
			</SelectTrigger>
			<SelectContent alignItemWithTrigger={false}>
				{items.map(({ value, label }) => (
					<SelectItem key={value} value={value}>
						{label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
