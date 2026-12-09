# @just-web/toolkits

## 4.1.1

### Patch Changes

- 1ebdecc: Make the DOM, storage, cookie, locale, style and media-query helpers safe to call without browser globals, such as during SSR or in Node.
  They used to throw a `ReferenceError` when `document`, `window`, `navigator`, `localStorage`, `sessionStorage` or `matchMedia` was missing.
  They now return their documented fallback instead: `null` or `undefined` for reads, nothing for writes, and a no-op cleanup for subscriptions.
  The theme stores return a no-op store, and `getCSSVariableValue()` returns an empty string for each property.

## 4.1.0

### Minor Changes

- 1b7f6bf: Add support for the CSS `color-scheme` property.
  
  - `getColorScheme()`, `observeColorScheme()`, and `useColorScheme()` (from `@just-web/toolkits/react`) report the scheme an element renders in: `'light'` or `'dark'`.
    They follow `color-scheme`, so they reflect a theme the user picked, which `prefers-color-scheme` does not.
  - `ColorSchemePropertyValue` types the values of the property (`'normal'`, `'light dark'`, `'only light'`, and others).
    `ColorScheme` is unchanged.
  
  The `prefers-color-scheme` helpers now say in their docs that they report the OS preference, not the scheme the page renders in, and inside an iframe the scheme of the `<iframe>` element.
  A new Storybook page shows theme switching with `color-scheme`: set it in CSS (or with Tailwind CSS v4 `scheme-*` classes) keyed on the `data-theme` attribute the theme stores write.

### Patch Changes

- 47b76fc: Include `CHANGELOG.md` in the published package.

## 4.0.0

### Major Changes

- e2d6ac6: Drop the CommonJS build. The package is now ESM only.
  
  This follows `type-plus` 8.0.0, which is ESM only.
  The `require` conditions are removed from `exports`, `main` and `types` now point to `./dist/index.js` and `./dist/index.d.ts`, and `dist` no longer contains `.cjs` or `.d.cts` files.
  `@just-web/toolkits/env` keeps its `development` and `production` conditions, now resolving to ES modules.
  `engines.node` is now `^20.19.0 || >=22.12.0`.
  
  Migration:
  
  - `import` from ESM code works as before.
  - `require('@just-web/toolkits')` still works on Node.js 20.19+ and 22.12+, which load ES modules through `require()` without a flag.
  - On older Node.js, upgrade Node.js, or load the package with `await import('@just-web/toolkits')`.
  - Tools that read `dist/*.cjs` paths directly must switch to the `dist/*.js` files.

### Patch Changes

- 4ae5fcc: Update `type-plus` to `8.0.0`.

## 3.7.0

### Minor Changes

- 4b5f728: Add `@just-web/toolkits/env` with an `isDev` constant resolved through export conditions
  
  `isDev` lets libraries write development-only code that bundlers drop from production builds and that does not throw where `process` is undefined:
  
  - `development` condition → `true`
  - `production` condition → `false`
  - no condition → `true` only when `process.env.NODE_ENV` is set and does not start with `prod` (a browser with no `process` gets `false`)
  
  Every condition has both an `import` and a `require` entry, so CommonJS consumers get it too, which `esm-env` does not offer.
  Libraries that use it must keep `@just-web/toolkits/env` external rather than bundling it into their own `dist`.

## 3.6.0

### Minor Changes

- d2e63bc: Add animation utilities: `getPendingAnimations`, `observePendingAnimations`, `settleAnimations`, `waitForAnimations`
  
  New `animation/` module for keying off the real end state of CSS transitions, CSS animations, and Web Animations instead of polling computed styles or sleeping:
  
  - `getPendingAnimations(target?, options?)` — lists finite, non-idle animations on an element or document
  - `observePendingAnimations(callback, target?, options?)` — calls back with the current pending animations immediately, then again on every start, finish, or cancel
  - `settleAnimations(target?, options?)` — fast-forwards finite animations to their end and pauses infinite ones, for instant test assertions and visual snapshots
  - `waitForAnimations(target?, options?)` — resolves once no finite animation is pending
  
  Each accepts an optional `Element` or `Document` target (defaults to `document`) and a shared `WaitForAnimationsOptions` type for `subtree`, `filter`, `settleFrames`, `timeout`, and `signal`.

## 3.5.4

### Patch Changes

- 5bdcefa: Update `type-plus` to `8.0.0-beta.12`.

## 3.5.3

### Patch Changes

- 5e6a487: Pin `type-plus` to the exact version `8.0.0-beta.10` instead of a caret range.
  
  `type-plus` 8 is a prerelease line where breaking changes have landed between betas. An exact version turns each future bump into a reviewable pull request instead of something a lockfile refresh can do silently.

## 3.5.2

### Patch Changes

- c7745d5: Depend on `type-plus@^8.0.0-beta.10` — a range on the 8.x line, not an exact pin.
  
  These packages previously pinned an exact `type-plus` 8 prerelease, so the dependency could
  never resolve forward and consumers were stuck on `8.0.0-beta.8`, which has a CJS packaging
  defect: the package is `"type": "module"` and its `cjs/` build carries no `{"type":"commonjs"}`
  marker, so `require()` fails with `ReferenceError: exports is not defined in ES module scope`.
  The previous release moved to `^7.6.2` to escape that, which was the wrong fix — the 8.x line is
  where these packages belong.
  
  `^8.0.0-beta.10` resolves to `>=8.0.0-beta.10 <9.0.0-0`, so the CJS fix in `beta.10` and every
  later 8.x release — prerelease or stable — flow in without another pin. The emitted declarations
  and JavaScript are unchanged.

## 3.5.1

### Patch Changes

- 51a0c8d: Depend on `type-plus@^7.6.2` instead of an `8.0.0-beta` prerelease.
  
  Both packages pinned an exact `type-plus` 8 prerelease as a runtime dependency — `8.0.0-beta.7`
  in `@just-web/css` and `8.0.0-beta.8` in `@just-web/toolkits` — so every consumer of a `latest`
  release was pulled onto a prerelease, and a consumer of both got two copies of it. `type-plus`
  `latest` is 7.6.2; its 8.x line is still in prerelease and its current beta has a CJS packaging
  defect. The emitted declarations and JavaScript are unchanged.

## 3.5.0

### Minor Changes

- d989aaa: Add the remaining CSS user-preference media features alongside `prefers-color-scheme`
  
  New `get*` / `observe*` pairs, following `getPrefersColorScheme` / `observePrefersColorScheme`:
  
  - `getPrefersContrast`, `observePrefersContrast` — `no-preference | less | more | custom`
  - `getPrefersReducedData`, `observePrefersReducedData` — `no-preference | reduce`
  - `getPrefersReducedMotion`, `observePrefersReducedMotion` — `no-preference | reduce`
  - `getPrefersReducedTransparency`, `observePrefersReducedTransparency` — `no-preference | reduce`
  
  Each ships its value type: `Contrast`, `ReducedData`, `ReducedMotion`, `ReducedTransparency`.
  
  Unlike `prefers-color-scheme`, which always resolves to `light` or `dark`, these features have a
  real `no-preference` state, so it is returned as a value rather than collapsed into a default. The
  optional first parameter is only the fallback used when `matchMedia` is unavailable (e.g. SSR).

## 3.4.0

### Minor Changes

- e8c0698: Add locale utilities: `getLocale`, `setLocale`, `observeLocale`

  New `locale/` module providing get/set/observe for the document's `lang` attribute:

  - `getLocale(defaultLocale?, element?)` — reads locale from `element.lang` > `navigator.language` > `defaultLocale`
  - `setLocale(locale, element?)` — sets the `lang` attribute on an element
  - `observeLocale(callback, element?)` — observes `lang` attribute changes via MutationObserver

## 3.3.1

### Patch Changes

- 705f979: Move `react-aria-components` to dev deps.

## 3.3.0

### Minor Changes

- 2f07c6c: Add `DataAttributeProps` interface for typing common `data-*` attributes such as `data-metrics` and `data-testid`, plus arbitrary `data-${string}` keys.

## 3.2.0

### Minor Changes

- 6dc7065: Add `@just-web/toolkits/react.js` and `@just-web/toolkits/theme.js` imports.

  The `@just-web/toolkits/react` and `@just-web/toolkits/theme` imports are deprecated and will be removed in the next major release.

## 3.1.1

### Patch Changes

- 9022a34: Add function overloads for null/undefined inputs in CSS unit utilities to preserve literal return types. `convertCssUnit`, `createCssUnitConverter`, `getCssUnit`, `isEffectivelyZero`, `parseCssNumber`, `parseCssValue`, `px2rem`, and `rem2px` now narrow correctly when given `null` or `undefined`.

## 3.1.0

### Minor Changes

- 98e1e31: Add `convertCssUnit` and `createCssUnitConverter` for general CSS length unit conversion. Supports `px`, `rem`, `em`, `vw`, `vh`, `vmin`, `vmax`, `lh`, `rlh`, `ch`, `%`, and absolute units. Browser auto-detect for rootFontSize and viewport when options omitted. Throws when required context is missing.
- da60f49: Add CSS unit utilities: `getCssUnit`, `isEffectivelyZero`, `parseCssNumber`, and `parseCssValue` for parsing and inspecting CSS length and percentage values.

## 3.0.0

### Major Changes

- bce34d6: `observeAttributes` and `observeDataAttributes` now return an unsubscribe function instead of `MutationObserver`. The functions also support SSR by returning a no-op function when `document` is unavailable.

## 2.1.0

### Minor Changes

- 86d98b1: Add `ColorScheme` type.
- 7f576b3: Accept `null` as input where values originate from DOM/browser (e.g. `getAttribute`, `getItem`, refs). Unify higher-level API outputs to `undefined`.

  - **Input**: `element`, `value`, `entry`, and `id` parameters now accept `null` (e.g. from refs, `getAttribute()`).
  - **Output**: `useAttribute` returns `[string | undefined, setter]` (was `[string | null, ...]`). Theme store subscribe handlers receive `ThemeEntry | undefined` (was `ThemeEntry | undefined | null`).
  - **Migration**: `useAttribute` consumers using `value === null` should use `value === undefined` or optional chaining. Theme store handlers: remove `| null` from handler param type.
  - DOM-proximate APIs (`getAttribute`, `getDataAttribute`, `observeAttributes`) remain unchanged and continue to return/pass `null` per DOM spec.

## 2.0.0

### Major Changes

- e81d0ca: Refactor data attribute theme store to use pure parse and stringify.

  - Remove `retrieveThemeFromDataAttribute` and `applyThemeToDataAttribute`.
  - Add `parseDataAttribute` and `stringifyDataAttribute` with `options.separator` for space or comma-separated values.
  - `dataAttributeThemeStore` now uses `ParseStoredTheme` and `StringifyStoredTheme` types. Default parse/stringify use space separator; curry with `{ separator: ',' }` for comma-separated.
  - Write logic aligns with `stringifyClassName`: remove all theme values from existing, add entry's value.

  Migration:

  - Replace `retrieveThemeFromDataAttribute(themes, element, attr, { separator })` with `parseDataAttribute(themes, element.getAttribute(attr) ?? undefined, { separator })`.
  - Replace `applyThemeToDataAttribute(themes, element, attr, entry, { separator })` with `element.setAttribute(attr, stringifyDataAttribute(themes, element.getAttribute(attr) ?? undefined, entry, { separator }))` (or use `dataAttributeThemeStore` with curried parse/stringify).

### Minor Changes

- cfffaa4: Export `parseClassName`, `stringifyClassName`, `readClassName`, `writeClassName`, and `subscribeClassName` for className theme handling. `classNameThemeStore` now delegates to these functions and supports optional `parse` and `stringify` options for customization.
- 7e6e9d2: Add functional form for cookie and prefers-color-scheme theme stores. Export `readCookieTheme`, `writeCookieTheme`, `readPrefersColorSchemeTheme`, and `subscribePrefersColorSchemeTheme` for composable theme handling. `cookieThemeStore` and `prefersColorSchemeThemeStore` now delegate to these functions.
- dd65b13: Add optional `parse` option to `cookieThemeStore`, `localStorageThemeStore`, and `sessionStorageThemeStore` for custom parsing of stored theme strings. Export `ParseStoredTheme` type from theme entry point for typing custom parsers.
- f49019d: Add functional web storage decomposition and optional `onError` callback for theme persistence.

  - Export `readWebStorage`, `writeWebStorage`, `readLocalStorage`, `writeLocalStorage`, `readSessionStorage`, and `writeSessionStorage` for composable theme storage operations.
  - `localStorageThemeStore` and `sessionStorageThemeStore` now delegate to these functions.
  - Add optional `onError?: (error: unknown) => void` to both stores and write functions. Invoked when `setItem`/`removeItem` throws (e.g. quota exceeded, `SecurityError` in private mode). Silent failure when not provided.

## 1.0.0

### Major Changes

- de53da6: Simplify `observePrefersColorScheme` API from an object of theme handlers to a single callback.

  Migration:

  - Replace `observePrefersColorScheme({ light: (v) => ..., dark: (v) => ... })` with `observePrefersColorScheme((value) => ...)` where `value` is `'light'` or `'dark'`.

- d08ce79: Rename `defaultTheme` to `theme` across theme utilities for consistency.

  Migration:

  - Replace `defaultTheme` with `theme` in options for `getThemeByClassName`, `getThemeByDataAttribute`, `observeThemeByClassName`, `observeThemeByDataAttributes`, `useThemeByClassName`, `classNameThemeStore` get/subscribe, and `dataAttributeThemeStore` get/subscribe.

- 1ec767e: Change `themeEntry` signature to `(themes, theme)`. `themes` is now the first parameter; the theme key is the second. Aligns with other theme APIs like `composeThemeStores`.

  Migration:

  - `themeEntry(theme, themes)` → `themeEntry(themes, theme)`
  - `themeEntry('grayscale', themes)` → `themeEntry(themes, 'grayscale')`

- c4b247a: Change theme store creation functions to `fn(themes, options)` signature. `themes` is now the first parameter; store-specific config (element, storageKey, cookieName, etc.) is the second.

  Affected: `classNameThemeStore`, `dataAttributeThemeStore`, `localStorageThemeStore`, `sessionStorageThemeStore`, `cookieThemeStore`, `inMemoryThemeStore`, `composeThemeStores`.

  Migration:

  - `classNameThemeStore({ themes, element? })` → `classNameThemeStore(themes, { element? })`
  - `dataAttributeThemeStore({ themes, attributeName, element? })` → `dataAttributeThemeStore(themes, { attributeName, element? })`
  - `localStorageThemeStore({ themes, storageKey })` → `localStorageThemeStore(themes, { storageKey })`
  - `sessionStorageThemeStore({ themes, storageKey })` → `sessionStorageThemeStore(themes, { storageKey })`
  - `cookieThemeStore({ themes, cookieName, path?, ... })` → `cookieThemeStore(themes, { cookieName, path?, ... })`
  - `inMemoryThemeStore<Themes>()` → `inMemoryThemeStore(themes)`
  - `composeThemeStores(stores, themes, defaultTheme?)` → `composeThemeStores(themes, [store1, ...], { defaultTheme? })`

### Minor Changes

- 0fe533b: Add `clsx` re-export for constructing class names conditionally.
- 11a1d8e: Add `CSSProperties` type and `defineCSSProperties` utility for typing CSS properties including custom properties (`--*`) when defining styles.
- d7c7177: Add `getRemToPxScale` utility to read the current document's rem-to-px scale (root font size). Returns 16 in non-browser environments.
- 8a752c5: Add `JustClassName<RenderProps>` type.
- bb12ac5: Add `usePrefersColorScheme` React hook for subscribing to system color scheme preference.

  Returns `'light'` or `'dark'` based on the `prefers-color-scheme` media query and re-renders when the user changes their OS or browser light/dark setting.

- 9c1f583: Add `JustChildrenProps`, `JustChildren`, `JustChildrenFnProps` types and `resolveChildren` utility for render-props-aware `children` handling, mirroring the existing style and class-name APIs.
- 24d20a8: Add `classNameThemeStore(element?)` for a theme store that reads and writes theme via element class names. Refactor `getThemeByClassName`, `setThemeByClassName`, and `observeThemeByClassName` to use the store internally. Export `ClassNameThemeStore`, `ClassNameThemeStoreGetOptions`, `ClassNameThemeStoreSetOptions`, and `ClassNameThemeStoreSubscribeOptions` types. `observeThemeByClassName` now returns `{ disconnect }` instead of a `MutationObserver`.
- 9dabe0a: Add `getPrefersColorScheme` and `observePrefersColorScheme` utilities.
- 35e13e2: Add `composeThemeStores(stores, themes, defaultTheme)` for composing multiple theme stores into one. Waterfall read (first non-empty value), write-to-all, no initial notify on subscribe.

  Theme store `subscribe(handler)` no longer calls the handler immediately. Handler is only invoked when the theme actually changes. Consumers needing the current value on mount must call `read()` explicitly. `observeThemeFromStores` and `createThemeHook` keep their initial sync for React integration.

- 131e4fd: Add store factory tuple support to `composeThemeStores`. Each store position can now be a concrete store or a factory config `[factory]` or `[factory, options]`. Factories receive `themes` and optional options, enabling inline store creation with proper options autocomplete per position.

  New exports: `ThemeStoreFactory`, `ComposeThemeStoreEntry`.

- f31f7a3: Add `cookieThemeStore` and `getThemeFromCookie` for theme persistence in cookies. Enables SSR-readable theme (avoid flash of wrong theme in Next.js, Remix, etc.). Supports options: `cookieName`, `path`, `maxAge`, `sameSite`, `secure`. Cross-tab sync is not supported.
- a670afb: Augment `Properties` type to support custom CSS properties (variables) with `--` prefix via `csstype` module augmentation.
- 4212673: Add `toDomStyle`
- 24d20a8: Add `dataAttributeThemeStore(attributeName, element?)` for a theme store that reads and writes theme via a data attribute. Refactor `getThemeByDataAttribute`, `setThemeByDataAttribute`, and `observeThemeByDataAttributes` to use the store internally. Export `DataAttributeThemeStore` and related option types. `observeThemeByDataAttributes` now returns `{ disconnect }` instead of a `MutationObserver`.
- 2a581a0: Add `JustClassNameProps` and `JustClassNameFnProps` types.
- ff819f0: Add `JustStyleProps`, `JustStyle`, `JustStyleFnProps` types and `resolveStyle` utility for render-props-aware `style` handling, mirroring the existing class-name API.
- 24d20a8: Add `localStorageThemeStore(storageKey)` for a theme store backed by localStorage for a fixed key. Refactor `getThemeFromLocalStorage`, `setThemeToLocalStorage`, and `observeThemeFromLocalStorage` to use the store internally. Export `LocalStorageThemeStore` and `LocalStorageThemeStoreOptions` types.
- 16eaa69: Add `prefersColorSchemeThemeStore` for color-scheme-only theme composition.

  Read-only theme store that reads from `prefers-color-scheme`. Themes must include only `light` and `dark` keys. Use in `composeThemeStores` as system preference fallback when user has not chosen a theme.

- 19551af: Add `getCSSVariableValue`.
- 4ec3deb: Add `resolveClassName`.
- 24d20a8: Add `sessionStorageThemeStore(storageKey)` for a theme store backed by sessionStorage for a fixed key. Refactor `getThemeFromSessionStorage`, `setThemeToSessionStorage`, and `observeThemeFromSessionStorage` to use the store internally. Export `SessionStorageThemeStore` and `SessionStorageThemeStoreOptions` types.
- f017c9e: Add theme storage utilities and `ThemeStorageOptions` type for persisting theme in localStorage or sessionStorage.

  - Add `ThemeStorageOptions` type and `defineThemeStorageOptions()` for typed theme storage configuration.
  - Add `getThemeFromLocalStorage()` and `setThemeToLocalStorage()` to read and write the theme key in localStorage at a configurable key.
  - Add `getThemeFromSessionStorage()` and `setThemeToSessionStorage()` to read and write the theme key in sessionStorage at a configurable key.
  - Add `observeThemeFromLocalStorage()` to observe theme changes in localStorage (e.g. from other tabs) with a handler and `disconnect()` to stop observing.
  - Add `observeThemeFromSessionStorage()` to observe theme changes in sessionStorage with a handler and `disconnect()` to stop observing.

- 4dd565d: Add `appendId`.
- 908c49e: Widen `CSSProperties` to a union type so plain `Properties` (e.g. `React.CSSProperties`) are assignable.
- 5a61a07: Add React hooks and theme setter utilities.

  - **React** (`@just-web/toolkits/react`): Add `useAttribute` and `useThemeByClassName` hooks for subscribing to element attributes and theme-by-class-name in React.
  - **Theme**: Add `setThemeByClassName` and `setThemeByDataAttribute` for applying theme to a root element. Export `theme.types` for theme type definitions.
  - Add support of `null` for `element` parameters.

### Patch Changes

- 4852fe6: Change `ClassNameProps` from type alias to interface.
- 4e30251: Improve `DataAttribute` type so custom `data-*` attributes have better type inference.
- 186a10d: Fix `createThemeHook` / `useThemeStores` to unsubscribe from composed theme stores when the last React listener unmounts. Previously, subscriptions were never cleaned up, causing orphaned listeners and wasted work when switching views or stories. The hook now re-subscribes when a new listener mounts after a full unsubscribe.
- 03c7683: Fix CSSProperties to support type params
- 3e71a5e: Support `ThemeMap` (array theme values) in `observeThemeByClassName` and call the handler with `defaultTheme` when no theme class matches.
- 6b4e901: Simplify `observeThemeByDataAttributes` options type: single signature with `allowCustom?: true` and `defaultTheme?: string`. Removes overload duplication; behavior unchanged.
- 10052bc: Make `ThemeStore.set` optional to support read-only stores and add a console warning in `getThemeFromStore` when the stored theme value is invalid.
