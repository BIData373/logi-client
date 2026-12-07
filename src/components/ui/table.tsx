import { cn } from "cn"
import type * as React from "react"

function Table({ className, ...props }: React.ComponentProps<"table">) {
	return (
		<table
			data-slot="table"
			className={cn("w-full border-collapse text-sm", className)}
			{...props}
		/>
	)
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
	return (
		<thead
			data-slot="table-header"
			className={cn(
				"sticky top-0 z-10 border-b border-border bg-secondary",
				className,
			)}
			{...props}
		/>
	)
}

function TableBody(props: React.ComponentProps<"tbody">) {
	return <tbody data-slot="table-body" {...props} />
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
	return (
		<tr
			data-slot="table-row"
			className={cn(
				"border-b border-border last:border-0 hover:bg-secondary/40",
				className,
			)}
			{...props}
		/>
	)
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
	return (
		<th
			data-slot="table-head"
			className={cn(
				"h-10 px-4 text-start text-xs font-semibold text-muted-foreground",
				className,
			)}
			{...props}
		/>
	)
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
	return (
		<td
			data-slot="table-cell"
			className={cn("px-4 py-2 align-middle", className)}
			{...props}
		/>
	)
}

export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow }
