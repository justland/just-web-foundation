import { buddyConfigDefaults } from '@repobuddy/vitest/config'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	test: {
		coverage: {
			include: buddyConfigDefaults.include.source,
			exclude: buddyConfigDefaults.exclude.vitestDefault
		},
		projects: [
			'./libs/css/vitest.browser.config.ts',
			'./libs/css/vitest.node.config.ts',
			'./libs/toolkits/vitest.browser.config.ts',
			'./libs/toolkits/vitest.node.config.ts',
			'./libs/types/vitest.config.ts'
		]
	}
})
