import { useNavigate } from "@tanstack/react-router"
import { useListSpaces } from "#/api"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../ui/select"

interface SpaceSelectProps {
	spaceSlug: string
}

export function SpaceSelect({ spaceSlug }: SpaceSelectProps) {
	const { data: spaces = [] } = useListSpaces()
	const navigate = useNavigate()

	const items = spaces.map(({ urlName, name }) => ({
		value: urlName,
		label: name,
	}))

	function handleSpaceChange(nextSlug: string | null) {
		if (!nextSlug || nextSlug === spaceSlug) {
			return
		}
		navigate({
			to: "/admin/$spaceSlug/products",
			params: { spaceSlug: nextSlug },
		})
	}

	return (
		<Select items={items} value={spaceSlug} onValueChange={handleSpaceChange}>
			<SelectTrigger aria-label="סביבה" className="h-10 w-full rounded-md">
				<SelectValue />
			</SelectTrigger>
			<SelectContent className="p-1">
				{items.map(({ value, label }) => (
					<SelectItem key={value} value={value}>
						{label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
