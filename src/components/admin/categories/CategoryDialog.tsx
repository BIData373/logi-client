import type { CategoryWithImageDto } from "#/api/model"
import { Dialog, DialogContent } from "../../ui/dialog"
import { CategoryForm } from "./CategoryForm"

interface CategoryDialogProps {
	/** Undefined means creating a new category. */
	category?: CategoryWithImageDto
	onClose(): void
}

export function CategoryDialog({ category, onClose }: CategoryDialogProps) {
	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-w-md">
				<CategoryForm category={category} onDone={onClose} />
			</DialogContent>
		</Dialog>
	)
}
