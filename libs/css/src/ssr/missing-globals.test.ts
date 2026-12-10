import { afterEach, describe, expect, it, vi } from 'vitest'
import { observeAttributes } from '../utils/attribute.ts'
import { getCSSPropValues } from '../utils/get-css-prop-values.ts'
import { getPrefersColorTheme, observePrefersColorScheme } from '../utils/prefers-color-scheme.ts'

// `document` cannot be removed in browser mode, so these cover the globals that can,
// each missing while the DOM is present. `*.test.node.ts` covers running with no DOM at all.

afterEach(() => {
	vi.unstubAllGlobals()
})

describe('without matchMedia', () => {
	it('getPrefersColorTheme returns null', () => {
		vi.stubGlobal('matchMedia', undefined)
		expect(getPrefersColorTheme('light', 'dark')).toBeNull()
	})

	it('observePrefersColorScheme returns a no-op cleanup', () => {
		vi.stubGlobal('matchMedia', undefined)
		const cleanup = observePrefersColorScheme({ light: () => {}, dark: () => {} })
		expect(() => cleanup()).not.toThrow()
	})
})

describe('without MutationObserver', () => {
	it('observeAttributes returns an inert observer', () => {
		vi.stubGlobal('MutationObserver', undefined)
		const observer = observeAttributes({ class: () => {} })
		expect(observer.takeRecords()).toEqual([])
		expect(() => observer.disconnect()).not.toThrow()
	})
})

describe('without getComputedStyle', () => {
	it('getCSSPropValues returns empty strings', () => {
		vi.stubGlobal('getComputedStyle', undefined)
		expect(getCSSPropValues(document.body, '--a')).toEqual([''])
	})
})
