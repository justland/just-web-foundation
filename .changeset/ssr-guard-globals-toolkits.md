---
'@just-web/toolkits': patch
---

Make the DOM, storage, cookie, locale, style and media-query helpers safe to call without browser globals, such as during SSR or in Node.
They used to throw a `ReferenceError` when `document`, `window`, `navigator`, `localStorage`, `sessionStorage` or `matchMedia` was missing.
They now return their documented fallback instead: `null` or `undefined` for reads, nothing for writes, and a no-op cleanup for subscriptions.
The theme stores return a no-op store, and `getCSSVariableValue()` returns an empty string for each property.
