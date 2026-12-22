import { Search } from "lucide-react"
import { cn } from "#/lib/utils"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"

interface SearchBarProps {
	value: string
	placeholder: string
	className?: string
	onChange(value: string): void
}

export function SearchBar({
	value,
	placeholder,
	className,
	onChange,
}: SearchBarProps) {
	function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
		onChange(e.target.value)
	}

	return (
		<InputGroup className={cn("bg-card", className)}>
			<InputGroupInput
				type="search"
				placeholder={placeholder}
				value={value}
				onChange={handleChange}
			/>
			<InputGroupAddon>
				<Search />
			</InputGroupAddon>
		</InputGroup>
	)
}
