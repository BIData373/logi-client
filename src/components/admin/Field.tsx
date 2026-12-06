import { cn } from "cn"
import type { ReactNode } from "react"

interface FieldProps {
	label: string
	error?: string
	className?: string
	children: ReactNode
}

export function Field({ label, error, className, children }: FieldProps) {
	return (
		// biome-ignore lint/a11y/noLabelWithoutControl: the control is passed as children
		<label className={cn("flex flex-col gap-1.5", className)}>
			<span className="text-sm font-medium">{label}</span>
			{children}
			{error && (
				<span className="text-xs text-destructive-strong">{error}</span>
			)}
		</label>
	)
}
