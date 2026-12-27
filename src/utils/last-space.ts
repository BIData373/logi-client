const STORAGE_KEY = "logi.lastSpace"

export function getRememberedSpace() {
	return localStorage.getItem(STORAGE_KEY)
}

export function rememberSpace(spaceSlug: string) {
	localStorage.setItem(STORAGE_KEY, spaceSlug)
}
