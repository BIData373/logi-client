import { isAxiosError } from "axios"

export function getErrorMessage(error: unknown) {
	if (isAxiosError(error)) {
		const message = error.response?.data?.message
		if (Array.isArray(message)) return message.join(", ")
		if (typeof message === "string") return message
	}
	return error instanceof Error ? error.message : "אירעה שגיאה"
}
