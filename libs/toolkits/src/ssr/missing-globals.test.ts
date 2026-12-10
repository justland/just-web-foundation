import { afterEach, describe, expect, it, vi } from 'vitest'
import { observeAttributes } from '../attributes/observe-attribute.ts'
import { observeLocale } from '../locale/observe-locale.ts'
import { getCSSVariableValue } from '../style/get-css-variable-value.ts'
import { readLocalStorage } from '../theme/local-storage/read-local-storage.ts'
import { writeLocalStorage } from '../theme/local-storage/write-local-storage.ts'
import { readSessionStorage } from '../theme/session-storage/read-session-storage.ts'
import { writeSessionStorage } from '../theme/session-storage/write-session-storage.ts'
import { themeEntry } from '../theme/theme-entry.ts'
import { localStorageThemeStore } from '../theme/theme-store/local-storage-theme-store/local-storage-theme-store.ts'
import { sessionStorageThemeStore } from '../theme/theme-store/session-storage-theme-store/session-storage-theme-store.ts'

// `document` and `window` cannot be removed in browser mode, so these cover the globals that can,
// each missing while the DOM is present. `*.test.node.ts` covers running with no DOM at all.
// Each test removes one global the way a server or worker runtime lacks it.

const themes = { light: 'light', dark: 'dark' } as const

afterEach(() => {
	vi.unstubAllGlobals()
	document.documentElement.removeAttribute('lang')
})

describe('without navigator', () => {
	it('observeLocale falls back to en when lang is removed', async () => {
		vi.stubGlobal('navigator', undefined)
		document.documentElement.setAttribute('lang', 'ja')
		const callback = vi.fn()
		const cleanup = observeLocale(callback)
		document.documentElement.removeAttribute('lang')
		await vi.waitFor(() => expect(callback).toHaveBeenCalledWith('en'))
		cleanup()
	})
})

describe('without MutationObserver', () => {
	it('observeAttributes returns a no-op cleanup', () => {
		vi.stubGlobal('MutationObserver', undefined)
		const cleanup = observeAttributes({ lang: () => {} })
		expect(() => cleanup()).not.toThrow()
	})
})

describe('without getComputedStyle', () => {
	it('getCSSVariableValue returns empty strings', () => {
		vi.stubGlobal('getComputedStyle', undefined)
		expect(getCSSVariableValue(document.body, '--a', '--b')).toEqual(['', ''])
	})
})

describe.each([
	{
		name: 'localStorage',
		read: readLocalStorage,
		write: writeLocalStorage,
		store: localStorageThemeStore
	},
	{
		name: 'sessionStorage',
		read: readSessionStorage,
		write: writeSessionStorage,
		store: sessionStorageThemeStore
	}
])('without $name', ({ name, read, write, store }) => {
	it('read returns undefined and write does nothing', () => {
		vi.stubGlobal(name, undefined)
		expect(() => write(themes, 'ssr-theme', themeEntry(themes, 'dark'))).not.toThrow()
		expect(read(themes, 'ssr-theme')).toBeUndefined()
	})

	it('store is a no-op store', () => {
		vi.stubGlobal(name, undefined)
		const s = store(themes, { storageKey: 'ssr-theme' })
		expect(s.read()).toBeUndefined()
		expect(() => s.write(themeEntry(themes, 'dark'))).not.toThrow()
		expect(() => s.subscribe(() => {})()).not.toThrow()
	})
})
