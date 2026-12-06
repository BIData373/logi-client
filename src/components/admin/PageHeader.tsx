import type { ReactNode } from "react"

interface PageHeaderProps {
	title: string
	description?: string
	actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
	return (
		<div className="mb-6 flex shrink-0 items-center justify-between gap-4">
			<div>
				<h1 className="font-heading text-2xl leading-8 font-semibold">
					{title}
				</h1>
				{description && (
					<p className="text-sm text-muted-foreground">{description}</p>
				)}
			</div>
			{actions}
		</div>
	)
}
