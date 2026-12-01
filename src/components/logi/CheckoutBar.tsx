import { cn } from "cn"
import type { ComponentProps } from "react"

export function CheckoutBar({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"flex w-full shrink-0 items-center gap-4 border-t border-border bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-bar",
				className,
			)}
			{...props}
		/>
	)
}
