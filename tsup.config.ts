import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig, type Options } from 'tsup';

const shared: Options = {
	outDir: 'dist',
	sourcemap: true,
	// theme-ui/jsx-runtime is intentionally NOT externalized: its package
	// has no `exports` map, so Node ESM consumers (Vite/Next/Node) cannot
	// resolve a bare `theme-ui/jsx-runtime` import. Bundling it inline keeps
	// `npm install retro-react` truly zero-config for consumers.
	noExternal: [/^theme-ui\/jsx-runtime/],
	external: ['react', 'react-dom', '@emotion/react', '@emotion/styled'],
};

// Mark every emitted module as a client module so the package works inside
// React Server Components / Next.js App Router without a wrapper. esbuild's
// banner option strips directives, so we prepend after the build. Each format
// only touches its own extension because the two builds run concurrently.
const addUseClient = (extension: '.mjs' | '.js') => async () => {
	for (const file of await readdir('dist')) {
		if (!file.endsWith(extension)) continue;
		const path = join('dist', file);
		const src = await readFile(path, 'utf8');
		if (!src.startsWith('"use client"')) {
			await writeFile(path, `"use client";\n${src}`);
		}
	}
};

// tsup sets `baseUrl` for its declaration build, which TypeScript 6 reports
// as deprecated.
const dts: Options['dts'] = {
	entry: ['src/index.tsx', 'src/icons/index.ts'],
	compilerOptions: { ignoreDeprecations: '6.0' },
};

export default defineConfig([
	{
		...shared,
		// One entry per component plus code splitting gives each component its
		// own chunk. With `sideEffects: false`, a consumer's bundler then drops
		// the chunks it does not import. A single-file bundle cannot be shaken
		// because top-level `styled()` calls count as side effects.
		entry: [
			'src/index.tsx',
			'src/icons/index.ts',
			'src/components/*/index.tsx',
		],
		format: 'esm',
		splitting: true,
		// tsup's rollup `treeshake` pass prunes exports per chunk and breaks
		// imports between split chunks, so esbuild's own shaking is used here.
		treeshake: false,
		clean: true,
		// Bundled declarations, emitted once per format as .d.ts and .d.mts.
		dts,
		onSuccess: addUseClient('.mjs'),
	},
	{
		...shared,
		entry: ['src/index.tsx', 'src/icons/index.ts'],
		format: 'cjs',
		splitting: false,
		treeshake: true,
		dts,
		onSuccess: addUseClient('.js'),
	},
]);
