import { cn } from "cn"
import { Heart } from "lucide-react"
import { useState } from "react"
import { Button } from "#/components/ui/button"

interface FavoriteButtonProps {
	active?: boolean
	defaultActive?: boolean
	onChange?: (active: boolean) => void
	className?: string
}

export function FavoriteButton({
	active,
	defaultActive = false,
	onChange,
	className,
}: FavoriteButtonProps) {
	const [inner, setInner] = useState(defaultActive)
	const on = active ?? inner

	return (
		<Button
			variant="ghost"
			size="icon-sm"
			aria-label="מועדפים"
			aria-pressed={on}
			className={cn(
				"rounded-full bg-card shadow-xs hover:bg-card",
				on && "text-destructive [&_svg]:fill-current",
				className,
			)}
			onClick={() => {
				setInner(!on)
				onChange?.(!on)
			}}
		>
			<Heart strokeWidth={1.75} />
		</Button>
	)
}
