import { createFileRoute, Outlet } from "@tanstack/react-router"
import { AdminSidebar } from "#/components/admin/AdminSidebar"

export const Route = createFileRoute("/admin")({
	component: AdminLayout,
})

function AdminLayout() {
	return (
		<div className="flex h-screen" dir="rtl">
			<AdminSidebar />
			<main className="flex min-w-0 flex-1 flex-col overflow-hidden p-8">
				<Outlet />
			</main>
		</div>
	)
}
