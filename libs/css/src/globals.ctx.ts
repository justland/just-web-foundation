function matchMediaSafe(query: string): MediaQueryList | undefined {
	return typeof matchMedia === 'undefined' ? undefined : matchMedia(query)
}

function getDocumentElementSafe(): Element | undefined {
	return typeof document === 'undefined' ? undefined : document.documentElement
}

/**
 * Access to browser globals. Each method returns `undefined` when its global is unavailable (e.g. SSR).
 */
export const ctx = {
	matchMedia: matchMediaSafe,
	getDocumentElement: getDocumentElementSafe
}
