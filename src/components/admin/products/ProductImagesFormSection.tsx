import { ImagePlus, Trash2 } from "lucide-react"
import { useState } from "react"
import { useFieldArray, useFormContext } from "react-hook-form"
import { Button } from "../../ui/button"
import { Input } from "../../ui/input"
import type { ProductFormValues } from "./product-form-schema"

export function ProductImagesFormSection() {
	const {
		control,
		formState: { errors },
	} = useFormContext<ProductFormValues>()
	const images = useFieldArray({ control, name: "images" })
	const [newImageUrl, setNewImageUrl] = useState("")

	const arrayError = (errors.images?.root ?? errors.images)?.message

	function handleAddImage() {
		const url = newImageUrl.trim()
		if (!url) return
		images.append({ url })
		setNewImageUrl("")
	}

	function handleUrlKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
		if (e.key !== "Enter") return
		e.preventDefault()
		handleAddImage()
	}

	return (
		<section className="flex flex-col gap-3">
			<h3 className="text-sm font-semibold">תמונות</h3>
			<div className="flex flex-wrap gap-3">
				{images.fields.map((field, index) => (
					<div key={field.id} className="flex w-28 flex-col gap-1">
						<div className="group relative size-28 overflow-hidden rounded-md border border-border bg-secondary">
							<img src={field.url} alt="" className="size-full object-cover" />
							<Button
								type="button"
								variant="destructive"
								size="icon-sm"
								aria-label="הסרת תמונה"
								className="absolute end-1 top-1 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
								onClick={() => images.remove(index)}
							>
								<Trash2 />
							</Button>
						</div>
						{errors.images?.[index]?.url && (
							<span className="text-xs text-destructive-strong">
								{errors.images[index]?.url?.message}
							</span>
						)}
					</div>
				))}
			</div>
			{arrayError && (
				<p className="text-xs text-destructive-strong">{arrayError}</p>
			)}
			<div className="flex gap-2">
				<Input
					dir="ltr"
					placeholder="https://example.com/image.jpg"
					value={newImageUrl}
					onChange={(e) => setNewImageUrl(e.target.value)}
					onKeyDown={handleUrlKeyDown}
				/>
				<Button type="button" variant="outline" onClick={handleAddImage}>
					<ImagePlus />
					הוספה
				</Button>
			</div>
		</section>
	)
}
