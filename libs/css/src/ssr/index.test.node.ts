import { describe, expect, it, vi } from 'vitest'
import {
	getAttribute,
	getCSSPropValues,
	getDataAttribute,
	getPrefersColorTheme,
	getThemeByClassName,
	getThemeByDataAttribute,
	observeAttributes,
	observeDataAttributes,
	observePrefersColorScheme,
	observeThemeByClassName,
	observeThemeByDataAttributes
} from '../index.ts'

// Runs in plain Node: no `document`, `matchMedia`, `MutationObserver`, or `getComputedStyle`.
// Each call must not throw and must return its documented SSR fallback.

const themes = { light: 'theme-light', dark: 'theme-dark' }

function expectInertObserver(observer: MutationObserver) {
	expect(observer.takeRecords()).toEqual([])
	expect(() => observer.observe({} as Node)).not.toThrow()
	expect(() => observer.disconnect()).not.toThrow()
}

it('runs without browser globals', () => {
	expect(typeof document).toBe('undefined')
	expect(typeof window).toBe('undefined')
	expect(typeof matchMedia).toBe('undefined')
	expect(typeof MutationObserver).toBe('undefined')
	expect(typeof getComputedStyle).toBe('undefined')
})

describe('attributes', () => {
	it('getAttribute returns undefined', () => {
		expect(getAttribute('class')).toBeUndefined()
	})

	it('getDataAttribute returns undefined', () => {
		expect(getDataAttribute('data-theme')).toBeUndefined()
	})

	it('observeAttributes returns an inert observer', () => {
		const handler = vi.fn()
		expectInertObserver(observeAttributes({ class: handler }))
		expect(handler).not.toHaveBeenCalled()
	})

	it('observeDataAttributes returns an inert observer', () => {
		expectInertObserver(observeDataAttributes({ 'data-theme': () => {} }))
	})
})

describe('theme by class name', () => {
	it('getThemeByClassName returns the default theme', () => {
		expect(getThemeByClassName({ themes })).toBeUndefined()
		expect(getThemeByClassName({ themes, defaultTheme: 'dark' })).toBe('dark')
	})

	it('observeThemeByClassName returns an inert observer', () => {
		const handler = vi.fn()
		expectInertObserver(observeThemeByClassName({ themes, handler }))
		expect(handler).not.toHaveBeenCalled()
	})
})

describe('theme by data attribute', () => {
	it('getThemeByDataAttribute returns the default theme', () => {
		expect(getThemeByDataAttribute({ attributeName: 'data-theme', themes })).toBeUndefined()
		expect(
			getThemeByDataAttribute({ attributeName: 'data-theme', themes, defaultTheme: 'dark' })
		).toBe('dark')
	})

	it('observeThemeByDataAttributes returns an inert observer', () => {
		const handler = vi.fn()
		expectInertObserver(
			observeThemeByDataAttributes({ attributeName: 'data-theme', themes, handler })
		)
		expect(handler).not.toHaveBeenCalled()
	})
})

describe('getCSSPropValues', () => {
	it('returns an empty string for each property', () => {
		expect(getCSSPropValues('--a')).toEqual([''])
		expect(getCSSPropValues('--a', '--b')).toEqual(['', ''])
	})

	it('returns an empty string for each property of a given element', () => {
		expect(getCSSPropValues({} as HTMLElement, '--a', '--b')).toEqual(['', ''])
	})
})

describe('prefers color scheme', () => {
	it('getPrefersColorTheme returns null', () => {
		expect(getPrefersColorTheme('light', 'dark')).toBeNull()
	})

	it('observePrefersColorScheme returns a no-op cleanup', () => {
		const light = vi.fn()
		const cleanup = observePrefersColorScheme({ light, dark: () => {} })
		expect(() => cleanup()).not.toThrow()
		expect(light).not.toHaveBeenCalled()
	})
})
