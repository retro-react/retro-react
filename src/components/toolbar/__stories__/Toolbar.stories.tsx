import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Tooltip } from '../../tooltip';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '../index';

const meta: Meta<typeof Toolbar> = {
	title: 'App chrome/Toolbar',
	id: 'components-toolbar',
	component: Toolbar,
	argTypes: {
		size: {
			control: { type: 'select' },
			options: ['small', 'medium', 'large'],
		},
	},
	decorators: [
		(Story) => (
			<div style={{ padding: 16, background: '#c0c0c0' }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof Toolbar>;

interface GlyphProps {
	d: string;
	size?: number;
}

// Small pixel glyphs in the current text colour, so they grey out with the
// button when it is disabled.
const Glyph = ({ d, size = 16 }: GlyphProps) => (
	<svg
		width={size}
		height={size}
		viewBox="0 0 16 16"
		shapeRendering="crispEdges"
		aria-hidden="true"
	>
		<path fill="currentColor" fillRule="evenodd" d={d} />
	</svg>
);

const NEW = 'M3 1h8l2 2v12H3zM4 2v12h8V4h-2V2z';
const OPEN = 'M1 3h5v1h8v2h1l-2 8H1zM2 5v7l1-6h10V5z';
const SAVE = 'M2 2h12v12H2zM4 3v4h8V3zM5 9v4h6V9zM9 10h1v2H9z';
const CUT =
	'M4 1h1v6H4zM11 1h1v6h-1zM5 7h1v1H5zM10 7h1v1h-1zM6 8h4v1H6zM3 9h3v1H3zM10 9h3v1h-3zM2 10h1v3H2zM6 10h1v3H6zM9 10h1v3H9zM13 10h1v3h-1zM3 13h3v1H3zM10 13h3v1h-3z';
const COPY = 'M2 1h8v3h4v11H6v-3H2zM3 2v9h3V4h3V2zM7 5v9h6V5z';
const PASTE = 'M6 1h4v1h3v13H3V2h3zM7 2v2h2V2zM5 6v8h6V6z';
const BOLD = 'M4 2h6v1h1v4h-1v1h1v1h1v4h-1v1H4zM7 4v3h2V4zM7 9v3h2V9z';
const ITALIC = 'M7 2h6v2h-2l-2 8h2v2H4v-2h2l2-8H7z';
const UNDERLINE = 'M4 2h3v8h2V2h3v9h-1v1H5v-1H4zM3 13h10v1H3z';

export const Default: Story = {
	args: { 'aria-label': 'Standard' },
	render: (args) => (
		<Toolbar {...args}>
			<ToolbarButton aria-label="New">
				<Glyph d={NEW} />
			</ToolbarButton>
			<ToolbarButton aria-label="Open">
				<Glyph d={OPEN} />
			</ToolbarButton>
			<ToolbarButton aria-label="Save">
				<Glyph d={SAVE} />
			</ToolbarButton>
			<ToolbarSeparator />
			<ToolbarButton aria-label="Cut">
				<Glyph d={CUT} />
			</ToolbarButton>
			<ToolbarButton aria-label="Copy">
				<Glyph d={COPY} />
			</ToolbarButton>
			<ToolbarButton aria-label="Paste" disabled>
				<Glyph d={PASTE} />
			</ToolbarButton>
		</Toolbar>
	),
};

export const ToggleButtons: Story = {
	render: () => {
		const [active, setActive] = useState<Record<string, boolean>>({
			Bold: true,
		});
		const formats = [
			{ name: 'Bold', d: BOLD },
			{ name: 'Italic', d: ITALIC },
			{ name: 'Underline', d: UNDERLINE },
		];
		return (
			<Toolbar aria-label="Formatting">
				{formats.map(({ name, d }) => (
					<ToolbarButton
						key={name}
						aria-label={name}
						active={!!active[name]}
						onClick={() =>
							setActive((current) => ({ ...current, [name]: !current[name] }))
						}
					>
						<Glyph d={d} />
					</ToolbarButton>
				))}
			</Toolbar>
		);
	},
};

export const WithTextLabels: Story = {
	render: () => (
		<Toolbar aria-label="File">
			<ToolbarButton>
				<Glyph d={NEW} />
				New
			</ToolbarButton>
			<ToolbarButton>
				<Glyph d={OPEN} />
				Open
			</ToolbarButton>
			<ToolbarButton disabled>
				<Glyph d={SAVE} />
				Save
			</ToolbarButton>
		</Toolbar>
	),
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			{(['small', 'medium', 'large'] as const).map((size) => (
				<Toolbar key={size} size={size} aria-label={`${size} toolbar`}>
					{[NEW, OPEN, SAVE].map((d, index) => (
						<ToolbarButton
							key={d}
							aria-label={['New', 'Open', 'Save'][index]}
							active={index === 2}
						>
							<Glyph d={d} size={size === 'large' ? 32 : 16} />
						</ToolbarButton>
					))}
				</Toolbar>
			))}
		</div>
	),
};

/**
 * Buttons wrapped in a Tooltip still share the toolbar's single tab stop.
 */
export const WithTooltips: Story = {
	render: () => (
		<div style={{ paddingTop: 32 }}>
			<Toolbar aria-label="Clipboard">
				<Tooltip label="Cut" delay={200}>
					<ToolbarButton aria-label="Cut">
						<Glyph d={CUT} />
					</ToolbarButton>
				</Tooltip>
				<Tooltip label="Copy" delay={200}>
					<ToolbarButton aria-label="Copy">
						<Glyph d={COPY} />
					</ToolbarButton>
				</Tooltip>
				<Tooltip label="Paste" delay={200}>
					<ToolbarButton aria-label="Paste">
						<Glyph d={PASTE} />
					</ToolbarButton>
				</Tooltip>
			</Toolbar>
		</div>
	),
};
