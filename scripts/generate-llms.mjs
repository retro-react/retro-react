// Writes llms.txt and llms-full.txt from the component sources, so coding
// agents get the real props without opening the type declarations.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { withCustomConfig } from 'react-docgen-typescript';

const root = new URL('..', import.meta.url).pathname;
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const componentsDir = join(root, 'src/components');

const GROUPS = {
	'Desktop shell': ['taskbar', 'desktopicon', 'window', 'windowmanager'],
	'Menus and dialogs': [
		'menubar',
		'menu',
		'contextmenu',
		'messagebox',
		'modal',
		'drawer',
		'popover',
		'tooltip',
	],
	'App chrome': [
		'toolbar',
		'statusbar',
		'listview',
		'tree',
		'tabs',
		'navbar',
		'breadcrumbs',
		'scrollbar',
	],
	'Form controls': [
		'button',
		'buttongroup',
		'togglebutton',
		'input',
		'passwordinput',
		'textarea',
		'numberinput',
		'select',
		'autocomplete',
		'checkbox',
		'radio',
		'switch',
		'slider',
		'datepicker',
		'groupbox',
		'documentupload',
	],
	'Data and feedback': [
		'table',
		'statistics',
		'avatar',
		'badge',
		'chip',
		'alert',
		'progress_bar',
		'spinner',
		'skeleton',
		'stepper',
		'carousel',
	],
	Layout: [
		'box',
		'card',
		'container',
		'accordion',
		'divider',
		'flexiblelayout',
		'group',
	],
	Theming: ['colorschemeprovider'],
	'Retro extras': [
		'crt',
		'terminal',
		'pager',
		'wordart',
		'marquee',
		'typewritertext',
		'sevensegmentdisplay',
		'starfield',
		'mousetrail',
		'pixelatedimage',
		'background',
		'text',
	],
};

// `portal` is internal and not exported from the package.
const INTERNAL = new Set(['portal']);

const parser = withCustomConfig(join(root, 'tsconfig.json'), {
	savePropValueAsString: true,
	shouldExtractLiteralValuesFromEnum: true,
	shouldRemoveUndefinedFromOptional: true,
	// Only props the library declares; inherited DOM attributes are noise.
	propFilter: (prop) =>
		!prop.parent || !prop.parent.fileName.includes('node_modules'),
});

const sourceFiles = (dir) =>
	readdirSync(join(componentsDir, dir))
		.filter(
			(file) =>
				file.endsWith('.tsx') &&
				file !== 'index.tsx' &&
				!file.endsWith('.styled.tsx'),
		)
		.map((file) => join(componentsDir, dir, file));

const oneLine = (text) => text.replace(/\s+/g, ' ').trim();
const firstSentence = (text) => {
	const line = oneLine(text);
	const end = line.search(/\.(\s|$)/);
	return end < 0 ? line : line.slice(0, end + 1);
};

const directories = readdirSync(componentsDir, { withFileTypes: true })
	.filter((entry) => entry.isDirectory() && !INTERNAL.has(entry.name))
	.map((entry) => entry.name);

const grouped = new Set(Object.values(GROUPS).flat());
const ungrouped = directories.filter((dir) => !grouped.has(dir));
if (ungrouped.length > 0) {
	throw new Error(
		`Add these component directories to GROUPS in scripts/generate-llms.mjs: ${ungrouped.join(', ')}`,
	);
}

// Runs after tsup, so the built entry tells us what the package exports.
const exported = new Set(
	Object.keys(createRequire(import.meta.url)(join(root, 'dist/index.js'))),
);

const docsByDirectory = new Map(
	directories.map((dir) => [
		dir,
		parser
			.parse(sourceFiles(dir))
			.filter((doc) => exported.has(doc.displayName)),
	]),
);

const schemeCount = Object.keys(
	createRequire(import.meta.url)(join(root, 'dist/index.js')).colorSchemes,
).length;

const header = `# ${pkg.name}

> ${pkg.description}

Version ${pkg.version}. Install with \`npm install ${pkg.name}\`. Needs React 18 or 19. Every component is a named export of \`${pkg.name}\`, for example \`import { Button, Window } from '${pkg.name}'\`. There is no provider to add and no stylesheet to import.
`;

const conventions = `## Conventions

- Every component forwards its ref and accepts \`className\`, \`style\`, an \`sx\` prop (Theme UI style object) and the DOM attributes of its root element.
- The root element has the class \`retro-ui\` plus \`<name>-root\`, for example \`button-root\`.
- Stateful components can be controlled (\`value\` or \`open\` with a change callback) or uncontrolled (\`defaultValue\` or \`defaultOpen\`). A few older components use their own prop names; the props listed for each component are the source of truth.
- Event handlers you pass are called before the component's own. Call \`event.preventDefault()\` to skip the built-in handling.
- Icons live in a separate entry point: \`import { FolderIcon } from '${pkg.name}/icons'\`. They are pixel icons with a \`size\` of 16 or 32 and a \`title\` prop for an accessible name.
- Colour schemes: wrap any part of the app in \`<ColorSchemeProvider scheme={colorSchemes.brick}>\` to recolour it.
- For the bitmap interface font, add \`import '${pkg.name}/fonts.css'\` once.
- All modules are marked \`"use client"\`. In the Next.js App Router they can be imported from a Server Component file but render on the client.
- The look is Windows 95 and 98: grey \`#c0c0c0\` surfaces, navy \`#000080\` selection, no rounded corners. \`Button\` is the grey push button by default; \`variant="primary"\` makes it navy.
- Colours follow the Windows 95 and 98 colour schemes. Wrap any part of the tree in \`<ColorSchemeProvider scheme={colorSchemes.brick}>\` to change them, or put the result of \`getColorSchemeVariables(colorSchemes.brick)\` on \`:root\`. \`colorSchemes\` has ${schemeCount} schemes, among them \`windowsStandard\` (the default look), \`highContrastBlack\` and \`highContrastWhite\`. A custom scheme is an object of the same shape (\`ColorScheme\`).
- Put app content inside \`Window\`. Use \`MessageBox\` for confirmations, \`Modal\` for custom dialogs, \`Menubar\` with \`MenubarMenu\` and \`MenuItem\` for application menus, and \`Taskbar\` with \`StartMenu\` for a desktop shell.
`;

const index = [header, conventions];
const full = [header, conventions];

for (const [group, dirs] of Object.entries(GROUPS)) {
	const present = dirs.filter((dir) => docsByDirectory.has(dir));
	index.push(`## ${group}\n`);
	full.push(`## ${group}\n`);
	for (const dir of present) {
		for (const doc of docsByDirectory.get(dir)) {
			const summary = doc.description ? firstSentence(doc.description) : '';
			index.push(`- \`${doc.displayName}\`${summary ? `: ${summary}` : ''}`);

			full.push(`### ${doc.displayName}\n`);
			if (doc.description) full.push(`${doc.description.trim()}\n`);
			const example = doc.tags?.example;
			if (example) full.push('```tsx\n' + example.trim() + '\n```\n');
			const props = Object.values(doc.props).sort((a, b) =>
				a.name.localeCompare(b.name),
			);
			if (props.length === 0) {
				full.push(
					'No props of its own beyond the DOM attributes of its root.\n',
				);
				continue;
			}
			full.push('| Prop | Type | Default | Description |');
			full.push('| --- | --- | --- | --- |');
			for (const prop of props) {
				const type = (prop.type.raw ?? prop.type.name).replace(/\|/g, '\\|');
				const fallback = prop.defaultValue?.value ?? '';
				const name = prop.required ? `${prop.name} (required)` : prop.name;
				full.push(
					`| \`${name}\` | \`${oneLine(type)}\` | ${fallback === '' ? '' : `\`${fallback}\``} | ${oneLine(prop.description).replace(/\|/g, '\\|')} |`,
				);
			}
			full.push('');
		}
	}
	index.push('');
}

index.push(`## More

- [Props for every component](https://unpkg.com/${pkg.name}/llms-full.txt): the same list with a props table and an example per component. It also ships in the package as \`node_modules/${pkg.name}/llms-full.txt\`.
- [Storybook](${pkg.homepage}): live examples and controls.
- [Source](${pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '')})
`);

writeFileSync(join(root, 'llms.txt'), index.join('\n'));
writeFileSync(join(root, 'llms-full.txt'), full.join('\n'));
console.log(
	`llms.txt and llms-full.txt written for ${[...docsByDirectory.values()].flat().length} components.`,
);
