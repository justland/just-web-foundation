import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
	output: 'static',
	base: process.env.SITE_BASE ?? '/just-web-foundation/',
	outDir: '../../docs',
	trailingSlash: 'always',
	site: 'https://justland.github.io',
	vite: {
		plugins: [tailwindcss()],
		build: {
			emptyOutDir: false
		}
	}
})
