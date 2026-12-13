import type { PropsWithChildren } from "react"
import { Badge } from "#/components/ui/badge"

export default function TabCount({ children }: PropsWithChildren) {
	return (
		<Badge className="bg-secondary text-muted-foreground">{children}</Badge>
	)
}
