import { useQueryClient } from "@tanstack/react-query"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import {
	getGetAllCategoriesQueryKey,
	useDeleteCategory,
	useGetAllCategories,
} from "#/api"
import type { CategoryWithImageDto } from "#/api/model"
import { Button } from "../../ui/button"
import { Card } from "../../ui/card"
import { Spinner } from "../../ui/spinner"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../ui/table"
import { ConfirmDialog } from "../ConfirmDialog"
import { getErrorMessage } from "../errors"
import { PageHeader } from "../PageHeader"
import { CategoryDialog } from "./CategoryDialog"

type DialogState =
	| { mode: "create" }
	| { mode: "edit"; category: CategoryWithImageDto }
	| null

export default function CategoriesAdminLayout() {
	const queryClient = useQueryClient()
	const { data: categories = [], isLoading, error } = useGetAllCategories()
	const [dialog, setDialog] = useState<DialogState>(null)
	const [deleting, setDeleting] = useState<CategoryWithImageDto | null>(null)

	const deleteCategory = useDeleteCategory({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: getGetAllCategoriesQueryKey(),
				})
				setDeleting(null)
			},
		},
	})

	return (
		<>
			<PageHeader
				title="קטגוריות"
				description="ניהול קטגוריות המוצרים"
				actions={
					<Button onClick={() => setDialog({ mode: "create" })}>
						<Plus />
						קטגוריה חדשה
					</Button>
				}
			/>

			<Card className="min-h-0">
				{isLoading ? (
					<div className="flex justify-center p-12">
						<Spinner className="size-6" />
					</div>
				) : error ? (
					<p className="p-8 text-center text-destructive-strong">
						{getErrorMessage(error)}
					</p>
				) : categories.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין קטגוריות עדיין
					</p>
				) : (
					<div className="min-h-0 flex-1 overflow-y-auto">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="w-20">תמונה</TableHead>
									<TableHead>שם</TableHead>
									<TableHead>Slug</TableHead>
									<TableHead className="w-28" />
								</TableRow>
							</TableHeader>
							<TableBody>
								{categories.map((category) => (
									<TableRow key={category.id}>
										<TableCell>
											<span className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-secondary">
												{category.image && (
													<img
														src={category.image.url}
														alt=""
														className="size-full object-cover"
													/>
												)}
											</span>
										</TableCell>
										<TableCell className="font-medium">
											{category.name}
										</TableCell>
										<TableCell className="text-muted-foreground" dir="ltr">
											<span className="block text-end">{category.slug}</span>
										</TableCell>
										<TableCell>
											<div className="flex justify-end gap-1">
												<Button
													variant="ghost"
													size="icon-sm"
													aria-label="עריכה"
													onClick={() => setDialog({ mode: "edit", category })}
												>
													<Pencil />
												</Button>
												<Button
													variant="destructive-soft"
													size="icon-sm"
													aria-label="מחיקה"
													onClick={() => setDeleting(category)}
												>
													<Trash2 />
												</Button>
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				)}
			</Card>

			<CategoryDialog
				open={dialog !== null}
				category={dialog?.mode === "edit" ? dialog.category : undefined}
				onOpenChange={(open) => !open && setDialog(null)}
			/>

			<ConfirmDialog
				open={deleting !== null}
				title="מחיקת קטגוריה"
				description={`האם למחוק את "${deleting?.name}"?`}
				pending={deleteCategory.isPending}
				error={
					deleteCategory.error
						? getErrorMessage(deleteCategory.error)
						: undefined
				}
				onConfirm={() =>
					deleting && deleteCategory.mutate({ pathParams: { id: deleting.id } })
				}
				onOpenChange={(open) => {
					if (!open) {
						setDeleting(null)
						deleteCategory.reset()
					}
				}}
			/>
		</>
	)
}
