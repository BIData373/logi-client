import { Search } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"

interface AdminSearchBarProps {
	value: string
	placeholder: string
	onChange(value: string): void
}

export function AdminSearchBar({
	value,
	placeholder,
	onChange,
}: AdminSearchBarProps) {
	return (
		<InputGroup className="mb-4 h-10 max-w-sm shrink-0 rounded-md bg-card">
			<InputGroupInput
				type="search"
				placeholder={placeholder}
				value={value}
				onChange={(e) => onChange(e.target.value)}
			/>
			<InputGroupAddon>
				<Search />
			</InputGroupAddon>
		</InputGroup>
	)
}
