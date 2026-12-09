# @just-web/css

## 0.9.2

### Patch Changes

- 1ebdecc: Make the attribute, theme, color-scheme and CSS property helpers safe to call without browser globals, such as during SSR or in Node.
  They used to throw a `ReferenceError` when `document`, `matchMedia`, `MutationObserver` or `getComputedStyle` was missing.
  `getThemeByClassName()` now returns `defaultTheme`, `getPrefersColorTheme()` returns `null`, `getCSSPropValues()` returns an empty string for each property,
  `observePrefersColorScheme()` returns a no-op cleanup, and the attribute observers return an inert `MutationObserver`.

## 0.9.1

### Patch Changes

- 77df98b: Document that `getPrefersColorTheme()` and `observePrefersColorScheme()` report the OS preference, not the scheme the page renders in.
  They do not change when the page sets `color-scheme`, and inside an iframe they report the scheme of the `<iframe>` element.
  For the rendered scheme, use `getColorScheme()` or `observeColorScheme()` from `@just-web/toolkits`.
- 47b76fc: Include `CHANGELOG.md` in the published package.

## 0.9.0

### Minor Changes

- e2d6ac6: Drop the CommonJS build. The package is now ESM only.
  
  This follows `type-plus` 8.0.0, which is ESM only.
  `main` and `types` now point to `./esm/index.mjs` and `./esm/index.d.mts`, and the `cjs` folder is no longer published.
  `engines.node` is now `^20.19.0 || >=22.12.0`.
  It is a minor bump because the package is still `0.x`.
  
  Migration:
  
  - `import` from ESM code works as before.
  - `require('@just-web/css')` still works on Node.js 20.19+ and 22.12+, which load ES modules through `require()` without a flag.
  - On older Node.js, upgrade Node.js, or load the package with `await import('@just-web/css')`.

### Patch Changes

- 4ae5fcc: Update `type-plus` to `8.0.0`.

## 0.8.7

### Patch Changes

- 5bdcefa: Update `type-plus` to `8.0.0-beta.12`.

## 0.8.6

### Patch Changes

- 5e6a487: Pin `type-plus` to the exact version `8.0.0-beta.10` instead of a caret range.
  
  `type-plus` 8 is a prerelease line where breaking changes have landed between betas. An exact version turns each future bump into a reviewable pull request instead of something a lockfile refresh can do silently.

## 0.8.5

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

## 0.8.4

### Patch Changes

- 51a0c8d: Depend on `type-plus@^7.6.2` instead of an `8.0.0-beta` prerelease.
  
  Both packages pinned an exact `type-plus` 8 prerelease as a runtime dependency — `8.0.0-beta.7`
  in `@just-web/css` and `8.0.0-beta.8` in `@just-web/toolkits` — so every consumer of a `latest`
  release was pulled onto a prerelease, and a consumer of both got two copies of it. `type-plus`
  `latest` is 7.6.2; its 8.x line is still in prerelease and its current beta has a CJS packaging
  defect. The emitted declarations and JavaScript are unchanged.

## 0.8.3

### Patch Changes

- 1303f62: Fix `Properties` the same way as `CSSProperties`.

## 0.8.2

### Patch Changes

- 8ac9f2d: Fix `CSSProperties` to support type param usage

## 0.8.1

### Patch Changes

- 534a4b7: Widen `CSSProperties` and `Properties` to union types so plain `Properties` (e.g. from React or csstype) are assignable.
  Remove deprecation from `@just-web/css` `CSSProperties` (will be the name of the type in `@just-web/toolkits`).

## 0.8.0

### Minor Changes

- 08f72f4: Add new `Properties` interface and `defineProperties` function with improved type parameters for CSS properties. The old `CSSProperties` interface and `defineCSSProperties` function are now deprecated but remain available for backward compatibility.

  Re-export other types from `csstype` package.

- 3b79e92: Build with `tsdown`
- 59a92f4: Add `defineProperties`, deprecated `defineCSSProperties`.
  Add `Properties` type, deprecated `CSSProperties` type.

  Update `StyleProps` type to include generic type parameters using `Properties` type instead of `CSSProperties` type.

  These changes improve alignment with the `csstype` package.

## 0.7.0

### Minor Changes

- c411967: Add `px2num` converter utility.

### Patch Changes

- 1d4c1db: Convert interface to type.
  Atomic, composable, and not extendable types are better defined as type.
  It allows tools like `docgen` to generate documentation for the types.

## 0.6.1

### Patch Changes

- 29f32cc: The return type of `px2rem` and `rem2px` should be `number` instead of `string`.

## 0.6.0

### Minor Changes

- 4a5ac34: Add `px2rem` convertor.
- fe03e6d: Add `rem2px` convertor.

## 0.5.0

### Minor Changes

- f73df8d: Add `allowCustom` option to `getThemeByDataAttribute` and `observeThemeByDataAttributes` to allow custom themes.

  Fix `getAttribute` return type.

## 0.4.0

### Minor Changes

- 1773699: Add `toDOMStyle()`

## 0.3.0

### Minor Changes

- fb4c174: Add CJS support.

## 0.2.0

### Minor Changes

- ba555ea: Added `getCSSPropValues` and `defineCSSProperties`

## 0.1.0

### Minor Changes

- 7056524: Support `className`, `data-*` and `prefers-color-scheme` for theming.
  Add utilities

  - `getAttribute` and `observeAttributes`
  - `getDataAttribute` and `observeDataAttribute`

- 4c1b218: Move `ClassNameProps`, `CSSProperties`, and `StyleProps` to `@just-web/css`
