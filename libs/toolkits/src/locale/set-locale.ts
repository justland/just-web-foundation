/**
 * Sets the `lang` attribute on an element.
 *
 * @param locale - The locale to set (e.g. `'en-US'`, `'ja'`)
 * @param element - The element to set `lang` on (default: `document.documentElement`)
 *
 * When no element is given and `document` is unavailable (e.g. SSR), does nothing.
 *
 * @example
 * ```ts
 * setLocale('ja')
 * // <html lang="ja">
 *
 * setLocale('fr', myElement)
 * // <div lang="fr">
 * ```
 */
export function setLocale(locale: string, element?: Element | null | undefined): void {
	const el = element ?? (typeof document !== 'undefined' ? document.documentElement : undefined)
	if (!el) return
	el.setAttribute('lang', locale)
}
