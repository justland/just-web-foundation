import { describe, expect, it, vi } from 'vitest'
import {
	getAttribute,
	getColorScheme,
	getCSSVariableValue,
	getDataAttribute,
	getLocale,
	getPendingAnimations,
	getPrefersColorScheme,
	getPrefersContrast,
	getPrefersReducedData,
	getPrefersReducedMotion,
	getPrefersReducedTransparency,
	observeAttributes,
	observeColorScheme,
	observeDataAttributes,
	observeLocale,
	observePendingAnimations,
	observePrefersColorScheme,
	observePrefersContrast,
	observePrefersReducedData,
	observePrefersReducedMotion,
	observePrefersReducedTransparency,
	setLocale,
	settleAnimations
} from '../index.ts'

// Runs in plain Node: no `document`, `window`, `navigator`, `matchMedia`, `MutationObserver`,
// `getComputedStyle`, or Web Storage. Each call must not throw and must return its documented SSR fallback.

it('runs without browser globals', () => {
	expect(typeof document).toBe('undefined')
	expect(typeof window).toBe('undefined')
	expect(typeof navigator).toBe('undefined')
	expect(typeof matchMedia).toBe('undefined')
	expect(typeof MutationObserver).toBe('undefined')
	expect(typeof getComputedStyle).toBe('undefined')
	expect(typeof localStorage).toBe('undefined')
	expect(typeof sessionStorage).toBe('undefined')
})

describe('attributes', () => {
	it('getAttribute returns null', () => {
		expect(getAttribute('lang')).toBeNull()
	})

	it('getDataAttribute returns null', () => {
		expect(getDataAttribute('data-theme')).toBeNull()
	})

	it('observeAttributes returns a no-op cleanup', () => {
		const handler = vi.fn()
		const cleanup = observeAttributes({ lang: handler })
		expect(() => cleanup()).not.toThrow()
		expect(handler).not.toHaveBeenCalled()
	})

	it('observeDataAttributes returns a no-op cleanup', () => {
		const cleanup = observeDataAttributes({ 'data-theme': () => {} })
		expect(() => cleanup()).not.toThrow()
	})
})

describe('locale', () => {
	it('getLocale returns the default locale', () => {
		expect(getLocale()).toBe('en')
		expect(getLocale('ja')).toBe('ja')
	})

	it('setLocale does nothing', () => {
		expect(() => setLocale('ja')).not.toThrow()
	})

	it('observeLocale returns a no-op cleanup', () => {
		const callback = vi.fn()
		const cleanup = observeLocale(callback)
		expect(() => cleanup()).not.toThrow()
		expect(callback).not.toHaveBeenCalled()
	})
})

describe('style', () => {
	it('getCSSVariableValue returns an empty string for each property', () => {
		expect(getCSSVariableValue('--a')).toEqual([''])
		expect(getCSSVariableValue('--a', '--b')).toEqual(['', ''])
	})
})

describe('animation', () => {
	it('getPendingAnimations returns an empty array', () => {
		expect(getPendingAnimations()).toEqual([])
	})

	it('observePendingAnimations calls back once with [] and returns a no-op cleanup', () => {
		const callback = vi.fn()
		const cleanup = observePendingAnimations(callback)
		expect(callback).toHaveBeenCalledOnce()
		expect(callback).toHaveBeenCalledWith([])
		expect(() => cleanup()).not.toThrow()
	})

	it('settleAnimations returns a no-op cleanup', () => {
		const cleanup = settleAnimations()
		expect(() => cleanup()).not.toThrow()
	})
})

describe('color scheme', () => {
	it('getColorScheme returns the default color scheme', () => {
		expect(getColorScheme()).toBe('light')
		expect(getColorScheme({ defaultColorScheme: 'dark' })).toBe('dark')
	})

	it('observeColorScheme returns a no-op cleanup', () => {
		const cleanup = observeColorScheme(() => {})
		expect(() => cleanup()).not.toThrow()
	})
})

describe('media features', () => {
	it.each([
		{ name: 'getPrefersColorScheme', get: getPrefersColorScheme, fallback: 'light', other: 'dark' },
		{
			name: 'getPrefersContrast',
			get: getPrefersContrast,
			fallback: 'no-preference',
			other: 'more'
		},
		{
			name: 'getPrefersReducedData',
			get: getPrefersReducedData,
			fallback: 'no-preference',
			other: 'reduce'
		},
		{
			name: 'getPrefersReducedMotion',
			get: getPrefersReducedMotion,
			fallback: 'no-preference',
			other: 'reduce'
		},
		{
			name: 'getPrefersReducedTransparency',
			get: getPrefersReducedTransparency,
			fallback: 'no-preference',
			other: 'reduce'
		}
	] as Array<{ name: string; get: (d?: any) => string; fallback: string; other: string }>)(
		'$name returns the default',
		({ get, fallback, other }) => {
			expect(get()).toBe(fallback)
			expect(get(other)).toBe(other)
		}
	)

	it.each([
		{ name: 'observePrefersColorScheme', observe: observePrefersColorScheme },
		{ name: 'observePrefersContrast', observe: observePrefersContrast },
		{ name: 'observePrefersReducedData', observe: observePrefersReducedData },
		{ name: 'observePrefersReducedMotion', observe: observePrefersReducedMotion },
		{ name: 'observePrefersReducedTransparency', observe: observePrefersReducedTransparency }
	] as Array<{ name: string; observe: (handler: (v: any) => void) => () => void }>)(
		'$name returns a no-op cleanup',
		({ observe }) => {
			const handler = vi.fn()
			const cleanup = observe(handler)
			expect(() => cleanup()).not.toThrow()
			expect(handler).not.toHaveBeenCalled()
		}
	)
})
