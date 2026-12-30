import { cn } from "cn"
import { type OrderItemDto, OrderProgress } from "#/api/model"
import { formatDate } from "#/utils/date-utils"
import { STATUS_COLORS } from "#/utils/order-status"

interface TimelineProps {
	item: OrderItemDto
	className?: string
}

/**
 * The statuses an order item went through, each taking up a share of the line
 * matching the time it was active. The line runs from the item's creation until
 * it was issued or rejected, or until now while it's in progress.
 */
export function Timeline({ item, className }: TimelineProps) {
	const isSettled = item.status.progress !== OrderProgress.in_progress
	// the last log is the one that settled the item
	const endTime = isSettled
		? (item.logs.at(-1)?.createdAt.getTime() ?? Date.now())
		: Date.now()
	// the logs are chronological, and the first status holds since the creation
	const segments = item.logs.map((log, index) => {
		const start = index === 0 ? item.createdAt : log.createdAt
		const end = item.logs[index + 1]?.createdAt.getTime() ?? endTime
		return {
			id: log.id,
			status: log.status,
			start,
			duration: Math.max(end - start.getTime(), 0),
		}
	})

	return (
		<div className={cn("flex flex-col gap-2", className)}>
			<div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
				{segments.map(({ id, status, duration }, index) => {
					// the status that ended the line has no duration, only a mark
					const isEnd = isSettled && index === segments.length - 1

					return (
						<div
							key={id}
							title={status.label}
							className={cn(
								// a status that barely lasted is still visible
								isEnd ? "w-3 shrink-0" : "min-w-1 basis-0",
								STATUS_COLORS[status.color].dotClass,
							)}
							style={{ flexGrow: isEnd ? 0 : duration }}
						/>
					)
				})}
			</div>
			<div className="flex justify-between text-xs text-muted-foreground">
				<span>{formatDate(item.createdAt)}</span>
				<span>{isSettled ? formatDate(endTime) : "היום"}</span>
			</div>
			<ol className="flex flex-col gap-1 text-sm">
				{segments.map(({ id, status, start }) => (
					<li key={id} className="flex items-center gap-2">
						<span
							className={cn(
								"size-2.5 shrink-0 rounded-full",
								STATUS_COLORS[status.color].dotClass,
							)}
						/>
						<span className="flex-1">{status.label}</span>
						<span className="text-muted-foreground tabular-nums">
							{formatDate(start)}
						</span>
					</li>
				))}
			</ol>
		</div>
	)
}
