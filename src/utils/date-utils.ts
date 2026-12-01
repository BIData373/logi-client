import { format } from "date-fns"

export const DATE_FORMAT = "dd/MM/yyyy"

export function formatDate(date: Date | string | number): string {
	return format(new Date(date), DATE_FORMAT)
}
