import { notFound } from "@tanstack/react-router"
import type { z } from "zod"

export function withSchema<TOutput>(schema: z.ZodType<TOutput, unknown>) {
	return (raw: unknown): TOutput => {
		const result = schema.safeParse(raw)

		if (!result.success) {
			throw notFound()
		}

		return result.data
	}
}
