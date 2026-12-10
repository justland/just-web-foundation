import { describe, expect, it, vi } from 'vitest'
import {
	classNameThemeStore,
	cookieThemeStore,
	dataAttributeThemeStore,
	getThemeFromCookie,
	localStorageThemeStore,
	prefersColorSchemeThemeStore,
	readClassName,
	readCookieTheme,
	readDataAttribute,
	readLocalStorage,
	readPrefersColorSchemeTheme,
	readSessionStorage,
	sessionStorageThemeStore,
	subscribeClassName,
	subscribeDataAttribute,
	subscribePrefersColorSchemeTheme,
	themeEntry,
	writeClassName,
	writeCookieTheme,
	writeDataAttribute,
	writeLocalStorage,
	writeSessionStorage
} from '../theme.ts'

// Runs in plain Node: no `document`, `window`, `matchMedia`, `MutationObserver`, or Web Storage.
// Reads return undefined (or the default), writes do nothing, subscriptions return a no-op cleanup,
// and stores are no-op stores.

const themes = { light: 'light', dark: 'dark' } as const
const dark = themeEntry(themes, 'dark')

function expectNoOpStore(store: {
	read: () => unknown
	write?: (entry: any) => void
	subscribe: (handler: () => void) => () => void
}) {
	expect(store.read()).toBeUndefined()
	expect(() => store.write?.(dark)).not.toThrow()
	expect(store.read()).toBeUndefined()
	const handler = vi.fn()
	const unsubscribe = store.subscribe(handler)
	expect(() => unsubscribe()).not.toThrow()
	expect(handler).not.toHaveBeenCalled()
}

describe('class name', () => {
	it('readClassName returns undefined', () => {
		expect(readClassName(themes)).toBeUndefined()
	})

	it('writeClassName does nothing', () => {
		expect(() => writeClassName(themes, dark)).not.toThrow()
		expect(() => writeClassName(themes, undefined)).not.toThrow()
	})

	it('subscribeClassName returns a no-op cleanup', () => {
		const handler = vi.fn()
		const unsubscribe = subscribeClassName(themes, handler)
		expect(() => unsubscribe()).not.toThrow()
		expect(handler).not.toHaveBeenCalled()
	})

	it('classNameThemeStore is a no-op store', () => {
		expectNoOpStore(classNameThemeStore(themes))
	})
})

describe('data attribute', () => {
	it('readDataAttribute returns undefined', () => {
		expect(readDataAttribute(themes, 'data-theme')).toBeUndefined()
	})

	it('writeDataAttribute does nothing', () => {
		expect(() => writeDataAttribute(themes, 'data-theme', dark)).not.toThrow()
		expect(() => writeDataAttribute(themes, 'data-theme', undefined)).not.toThrow()
	})

	it('subscribeDataAttribute returns a no-op cleanup', () => {
		const handler = vi.fn()
		const unsubscribe = subscribeDataAttribute(themes, 'data-theme', handler)
		expect(() => unsubscribe()).not.toThrow()
		expect(handler).not.toHaveBeenCalled()
	})

	it('dataAttributeThemeStore is a no-op store', () => {
		expectNoOpStore(dataAttributeThemeStore(themes, { attributeName: 'data-theme' }))
	})
})

describe('cookie', () => {
	it('readCookieTheme returns undefined', () => {
		expect(readCookieTheme(themes, { cookieName: 'theme' })).toBeUndefined()
	})

	it('writeCookieTheme does nothing', () => {
		expect(() => writeCookieTheme(themes, dark, { cookieName: 'theme' })).not.toThrow()
		expect(() => writeCookieTheme(themes, undefined, { cookieName: 'theme' })).not.toThrow()
	})

	it('cookieThemeStore is a no-op store', () => {
		expectNoOpStore(cookieThemeStore(themes, { cookieName: 'theme' }))
	})

	it('getThemeFromCookie reads the theme from a Cookie header', () => {
		const header = `theme=${encodeURIComponent(JSON.stringify(dark))}`
		expect(getThemeFromCookie(header, themes)).toEqual(dark)
		expect(getThemeFromCookie(undefined, themes)).toBeUndefined()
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
])('$name', ({ read, write, store }) => {
	it('read returns undefined and write does nothing', () => {
		expect(() => write(themes, 'theme', dark)).not.toThrow()
		expect(read(themes, 'theme')).toBeUndefined()
	})

	it('store is a no-op store', () => {
		expectNoOpStore(store(themes, { storageKey: 'theme' }))
	})
})

describe('prefers color scheme', () => {
	it('readPrefersColorSchemeTheme returns the default color scheme', () => {
		expect(readPrefersColorSchemeTheme(themes)).toEqual(themeEntry(themes, 'light'))
		expect(readPrefersColorSchemeTheme(themes, { defaultColorScheme: 'dark' })).toEqual(dark)
	})

	it('subscribePrefersColorSchemeTheme returns a no-op cleanup', () => {
		const handler = vi.fn()
		const unsubscribe = subscribePrefersColorSchemeTheme(themes, handler)
		expect(() => unsubscribe()).not.toThrow()
		expect(handler).not.toHaveBeenCalled()
	})

	it('prefersColorSchemeThemeStore reads the default and subscribes as a no-op', () => {
		const store = prefersColorSchemeThemeStore(themes)
		expect(store.read()).toEqual(themeEntry(themes, 'light'))
		const unsubscribe = store.subscribe(() => {})
		expect(() => unsubscribe()).not.toThrow()
	})
})
