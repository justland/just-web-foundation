/**
 * Gets the value of an attribute from an element.
 *
 * @param qualifiedName - The name of the attribute to get
 * @param element - The element to get the attribute from (accepts null e.g. from refs). Defaults to `document.documentElement`
 * @returns The attribute value cast to type T, or null if the attribute doesn't exist.
 *   Returns null when no element is given and `document` is unavailable (e.g. SSR).
 *
 * @example
 * ```ts
 * // Get theme from document root
 * const theme = getAttribute('data-theme')
 *
 * // Get data-testid from a specific element
 * const testId = getAttribute('data-testid', element)
 * ```
 */
export function getAttribute<T extends string>(
	qualifiedName: T,
	element?: Element | null | undefined
) {
	const el = element ?? (typeof document !== 'undefined' ? document.documentElement : undefined)
	return el ? el.getAttribute(qualifiedName) : null
}
