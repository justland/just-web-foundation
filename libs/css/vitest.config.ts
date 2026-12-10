import { buddyConfigDefaults } from '@repobuddy/vitest/config'
import { defineConfig } from 'vitest/config'

// Coverage is configured here, not in the projects: Vitest reads it only from the root config,
// and merges what every project reports.
export default defineConfig({
	test: {
		coverage: {
			include: buddyConfigDefaults.include.source,
			exclude: buddyConfigDefaults.exclude.test,
			// Floors, not targets. Calibrated a few points under what every leg of the CI
			// matrix reports (97.36 / 96.62 / 95.34 / 97.95 with the node project, identical on
			// ubuntu, macos and windows across both node versions) so a real regression fails `pnpm verify`
			// while normal drift does not.
			thresholds: { statements: 95, branches: 94, functions: 93, lines: 95 }
		},
		projects: ['./vitest.browser.config.ts', './vitest.node.config.ts']
	}
})
