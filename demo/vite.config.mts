import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	// Served next to the Storybook docs on GitHub Pages.
	base: '/retro-react/demo/',
	resolve: {
		alias: {
			// The demo always runs against the working tree, not a published build.
			'retro-react': fileURLToPath(
				new URL('../src/index.tsx', import.meta.url),
			),
		},
	},
	build: {
		outDir: '../docs-build/demo',
		emptyOutDir: true,
	},
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: ['../vitest.setup.ts'],
		include: ['src/**/*.test.{ts,tsx}'],
	},
});
