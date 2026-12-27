import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import { withSchema } from "#/utils/route-utils"

const StatusParamsSchema = z.object({
	statusId: z.coerce.number().int().positive(),
})

type StatusParams = z.infer<typeof StatusParamsSchema>

export const Route = createFileRoute("/admin/$spaceSlug/statuses/$statusId")({
	params: {
		parse: withSchema(StatusParamsSchema),
		stringify: ({ statusId }: StatusParams) => ({
			statusId: String(statusId),
		}),
	},
})
