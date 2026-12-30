import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { useCreateStatus, useUpdateStatus } from "#/api"
import { OrderProgress, StatusColor, type StatusDto } from "#/api/model"
import { useInvalidateStatuses } from "#/hooks/useInvalidateStatuses"
import { useAppSpace } from "#/hooks/useSpace"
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
import { StatusColorSelect } from "./StatusColorSelect"
import { PROGRESS_ITEMS } from "./status-options"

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
	const space = useAppSpace()
	const invalidateStatuses = useInvalidateStatuses()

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
		formState: { errors },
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

	function onSubmit(values: FormValues) {
		const data = { ...values, default: canBeDefault && values.default }
		if (status) {
			updateStatus.mutate({ pathParams: { id: status.id }, data })
		} else {
			createStatus.mutate({ data: { ...data, spaceId: space.id } })
		}
	}

	const submitError = createStatus.error ?? updateStatus.error
	const isPending = createStatus.isPending || updateStatus.isPending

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
							<StatusColorSelect
								value={field.value}
								onChange={field.onChange}
							/>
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
						{getErrorMessage(submitError)}
					</p>
				)}
				<Button type="button" variant="ghost" onClick={onDone}>
					ביטול
				</Button>
				<Button type="submit" disabled={isPending}>
					{status ? "שמירה" : "יצירה"}
				</Button>
			</DialogFooter>
		</form>
	)
}
