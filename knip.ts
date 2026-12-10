import type { KnipConfig } from 'knip'

const config: KnipConfig = {
	ignoreDependencies: [
		// Hoisting issue
		'pathe',
		// For CI
		'playwright'
	],
	workspaces: {
		// Node-environment tests (`*.test.node.ts`), which knip's Vitest plugin does not match by default.
		'libs/css': {
			entry: ['src/**/*.test.node.ts']
		},
		'libs/toolkits': {
			entry: ['src/**/*.test.node.ts']
		},
		'apps/website': {
			entry: ['src/styles/global.css']
		}
	}
}

export default config
