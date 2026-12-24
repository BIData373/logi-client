import { createFileRoute, Link } from "@tanstack/react-router"
import { useListSpaces } from "#/api"
import { getErrorMessage } from "#/components/admin/errors"
import { PageHeader } from "#/components/admin/PageHeader"
import { Card } from "#/components/ui/card"
import { Spinner } from "#/components/ui/spinner"
import { pageTitle } from "#/utils/page-title"

export const Route = createFileRoute("/admin/")({
	component: SpacePicker,
	head: () => ({ meta: [{ title: pageTitle("ניהול") }] }),
})

function SpacePicker() {
	const { data: spaces = [], isLoading, error } = useListSpaces()

	return (
		<main className="mx-auto flex max-w-xl flex-col p-8">
			<PageHeader title="ממשק ניהול" description="בחירת סביבה לניהול" />
			<Card>
				{isLoading ? (
					<div className="flex justify-center p-12">
						<Spinner className="size-6" />
					</div>
				) : error ? (
					<p className="p-8 text-center text-destructive-strong">
						{getErrorMessage(error)}
					</p>
				) : spaces.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין סביבות עדיין
					</p>
				) : (
					<ul>
						{spaces.map((space) => (
							<li
								key={space.id}
								className="border-b border-border last:border-b-0"
							>
								<Link
									to="/admin/$spaceSlug/products"
									params={{ spaceSlug: space.urlName }}
									className="flex items-center justify-between gap-3 px-4 py-3 outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
								>
									<span className="font-medium">{space.name}</span>
									<span className="text-sm text-muted-foreground" dir="ltr">
										{space.urlName}
									</span>
								</Link>
							</li>
						))}
					</ul>
				)}
			</Card>
		</main>
	)
}
