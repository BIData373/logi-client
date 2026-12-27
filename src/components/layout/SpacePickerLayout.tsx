import { Link } from "@tanstack/react-router"
import { useListSpaces } from "#/api"
import { getErrorMessage } from "#/components/admin/errors"
import { PageHeader } from "#/components/admin/PageHeader"
import { Card } from "#/components/ui/card"
import { Spinner } from "#/components/ui/spinner"

export default function SpacePickerLayout() {
	const { data: spaces = [], isLoading, error } = useListSpaces()

	function renderContent() {
		if (isLoading) {
			return (
				<div className="flex justify-center p-12">
					<Spinner className="size-6" />
				</div>
			)
		}
		if (error) {
			return (
				<p className="p-8 text-center text-destructive-strong">
					{getErrorMessage(error)}
				</p>
			)
		}
		if (spaces.length === 0) {
			return (
				<p className="p-12 text-center text-muted-foreground">
					אין סביבות עדיין
				</p>
			)
		}
		return (
			<ul>
				{spaces.map(({ id, name, urlName }) => (
					<li key={id} className="border-b border-border last:border-b-0">
						<Link
							to="/admin/$spaceSlug/products"
							params={{ spaceSlug: urlName }}
							className="flex items-center justify-between gap-3 px-4 py-3 outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
						>
							<span className="font-medium">{name}</span>
							<span className="text-sm text-muted-foreground" dir="ltr">
								{urlName}
							</span>
						</Link>
					</li>
				))}
			</ul>
		)
	}

	return (
		<main className="mx-auto flex max-w-xl flex-col p-8">
			<PageHeader title="ממשק ניהול" description="בחירת סביבה לניהול" />
			<Card>{renderContent()}</Card>
		</main>
	)
}
