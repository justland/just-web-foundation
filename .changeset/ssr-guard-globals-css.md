---
'@just-web/css': patch
---

Make the attribute, theme, color-scheme and CSS property helpers safe to call without browser globals, such as during SSR or in Node.
They used to throw a `ReferenceError` when `document`, `matchMedia`, `MutationObserver` or `getComputedStyle` was missing.
`getThemeByClassName()` now returns `defaultTheme`, `getPrefersColorTheme()` returns `null`, `getCSSPropValues()` returns an empty string for each property,
`observePrefersColorScheme()` returns a no-op cleanup, and the attribute observers return an inert `MutationObserver`.
