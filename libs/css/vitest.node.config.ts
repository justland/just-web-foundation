import { nodeTestPreset } from '@repobuddy/vitest/config'
import { defineConfig } from 'vitest/config'

// Runs `*.test.node.ts` in plain Node, with no `document`, `window`, or other browser globals,
// to cover the SSR fallbacks that browser mode cannot reach.
export default defineConfig({
	plugins: [nodeTestPreset()],
	test: {
		name: 'css (node)',
		setupFiles: ['./vitest.setup.node.ts']
	}
})
