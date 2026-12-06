import { useQueryClient } from "@tanstack/react-query"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import {
	getGetAllProductsQueryKey,
	useDeleteProduct,
	useGetAllProducts,
} from "#/api"
import type { ProductDto } from "#/api/model"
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
import { ProductDialog } from "./ProductDialog"

type DialogState = { mode: "create" } | { mode: "edit"; id: number } | null

export default function ProductsAdminLayout() {
	const queryClient = useQueryClient()
	const { data: products = [], isLoading, error } = useGetAllProducts()
	const [dialog, setDialog] = useState<DialogState>(null)
	const [deleting, setDeleting] = useState<ProductDto | null>(null)

	const deleteProduct = useDeleteProduct({
		mutation: {
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: getGetAllProductsQueryKey() })
				setDeleting(null)
			},
		},
	})

	return (
		<>
			<PageHeader
				title="מוצרים"
				description="הוספה, עריכה ומחיקה של מוצרים והסוגים שלהם"
				actions={
					<Button onClick={() => setDialog({ mode: "create" })}>
						<Plus />
						מוצר חדש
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
				) : products.length === 0 ? (
					<p className="p-12 text-center text-muted-foreground">
						אין מוצרים עדיין
					</p>
				) : (
					<div className="min-h-0 flex-1 overflow-y-auto">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="w-20">תמונה</TableHead>
									<TableHead>שם</TableHead>
									<TableHead>תיאור</TableHead>
									<TableHead className="w-28" />
								</TableRow>
							</TableHeader>
							<TableBody>
								{products.map((product) => (
									<TableRow key={product.id}>
										<TableCell>
											<span className="flex size-12 items-center justify-center overflow-hidden rounded-sm bg-secondary">
												{product.images[0] && (
													<img
														src={product.images[0].url}
														alt=""
														className="size-full object-cover"
													/>
												)}
											</span>
										</TableCell>
										<TableCell className="font-medium">
											{product.name}
										</TableCell>
										<TableCell className="max-w-md truncate text-muted-foreground">
											{product.description}
										</TableCell>
										<TableCell>
											<div className="flex justify-end gap-1">
												<Button
													variant="ghost"
													size="icon-sm"
													aria-label="עריכה"
													onClick={() =>
														setDialog({ mode: "edit", id: product.id })
													}
												>
													<Pencil />
												</Button>
												<Button
													variant="destructive-soft"
													size="icon-sm"
													aria-label="מחיקה"
													onClick={() => setDeleting(product)}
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

			<ProductDialog
				open={dialog !== null}
				productId={dialog?.mode === "edit" ? dialog.id : undefined}
				onOpenChange={(open) => !open && setDialog(null)}
			/>

			<ConfirmDialog
				open={deleting !== null}
				title="מחיקת מוצר"
				description={`האם למחוק את "${deleting?.name}"? פעולה זו אינה ניתנת לביטול.`}
				pending={deleteProduct.isPending}
				error={
					deleteProduct.error ? getErrorMessage(deleteProduct.error) : undefined
				}
				onConfirm={() =>
					deleting && deleteProduct.mutate({ pathParams: { id: deleting.id } })
				}
				onOpenChange={(open) => {
					if (!open) {
						setDeleting(null)
						deleteProduct.reset()
					}
				}}
			/>
		</>
	)
}
