import { zodResolver } from "@hookform/resolvers/zod"
import { cn } from "cn"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { useCreateStatus, useUpdateStatus } from "#/api"
import { OrderProgress, StatusColor, type StatusDto } from "#/api/model"
import { useInvalidateStatuses } from "#/hooks/useInvalidateStatuses"
import { useCurrentSpace } from "#/hooks/useSpace"
import { STATUS_BAR_CLASSES } from "#/utils/order-status"
import { Button } from "../../ui/button"
import {
	DialogBody,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../../ui/dialog"
import { Input } from "../../ui/input"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../ui/select"
import { getErrorMessage } from "../errors"
import { Field } from "../Field"
import { COLOR_ITEMS, PROGRESS_ITEMS } from "./status-labels"

const schema = z.object({
	label: z.string().trim().min(1, "שם הסטטוס חובה"),
	color: z.enum(StatusColor),
	progress: z.enum(OrderProgress),
	default: z.boolean(),
})

type FormValues = z.infer<typeof schema>

interface StatusFormProps {
	status?: StatusDto
	onDone(): void
}

export function StatusForm({ status, onDone }: StatusFormProps) {
	const space = useCurrentSpace()
	const invalidateStatuses = useInvalidateStatuses()
	const [submitError, setSubmitError] = useState<string>()

	const mutationOptions = {
		mutation: {
			onSuccess: () => {
				invalidateStatuses()
				onDone()
			},
		},
	}
	const createStatus = useCreateStatus(mutationOptions)
	const updateStatus = useUpdateStatus(mutationOptions)

	const {
		register,
		control,
		handleSubmit,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		resolver: zodResolver(schema),
		defaultValues: {
			label: status?.label ?? "",
			color: status?.color ?? StatusColor.gray,
			progress: status?.progress ?? OrderProgress.in_progress,
			default: status?.default ?? false,
		},
	})
	const canBeDefault = watch("progress") === OrderProgress.in_progress

	async function onSubmit(values: FormValues) {
		setSubmitError(undefined)
		const data = { ...values, default: canBeDefault && values.default }
		try {
			if (status) {
				await updateStatus.mutateAsync({
					pathParams: { id: status.id },
					data,
				})
			} else {
				await createStatus.mutateAsync({
					data: { ...data, spaceId: space.id },
				})
			}
		} catch (error) {
			setSubmitError(getErrorMessage(error))
		}
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
			<DialogHeader>
				<DialogTitle>{status ? "עריכת סטטוס" : "סטטוס חדש"}</DialogTitle>
			</DialogHeader>
			<DialogBody className="flex flex-col gap-4">
				<Field label="שם" error={errors.label?.message}>
					<Input {...register("label")} aria-invalid={!!errors.label} />
				</Field>
				<Field label="צבע">
					<Controller
						control={control}
						name="color"
						render={({ field }) => (
							<Select
								items={COLOR_ITEMS}
								value={field.value}
								onValueChange={field.onChange}
							>
								<SelectTrigger aria-label="צבע" className="h-10 w-full">
									<span
										className={cn(
											"size-3 shrink-0 rounded-full",
											STATUS_BAR_CLASSES[field.value],
										)}
									/>
									<SelectValue />
								</SelectTrigger>
								<SelectContent alignItemWithTrigger={false}>
									{COLOR_ITEMS.map(({ value, label }) => (
										<SelectItem key={value} value={value}>
											<span
												className={cn(
													"size-3 shrink-0 rounded-full",
													STATUS_BAR_CLASSES[value],
												)}
											/>
											{label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
				</Field>
				<Field label="משמעות">
					<Controller
						control={control}
						name="progress"
						render={({ field }) => (
							<Select
								items={PROGRESS_ITEMS}
								value={field.value}
								// the default status has to stay in progress
								disabled={status?.default}
								onValueChange={field.onChange}
							>
								<SelectTrigger aria-label="משמעות" className="h-10 w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent alignItemWithTrigger={false}>
									{PROGRESS_ITEMS.map(({ value, label }) => (
										<SelectItem key={value} value={value}>
											{label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					/>
				</Field>
				<label className="flex items-center gap-2 text-sm font-medium">
					<input
						type="checkbox"
						className="size-4 accent-primary"
						// replaced by choosing another, not by unchecking
						disabled={status?.default || !canBeDefault}
						{...register("default")}
					/>
					ברירת מחדל לפריטים חדשים
				</label>
			</DialogBody>
			<DialogFooter>
				{submitError && (
					<p className="me-auto text-sm text-destructive-strong">
						{submitError}
					</p>
				)}
				<Button type="button" variant="ghost" onClick={onDone}>
					ביטול
				</Button>
				<Button type="submit" disabled={isSubmitting}>
					{status ? "שמירה" : "יצירה"}
				</Button>
			</DialogFooter>
		</form>
	)
}
