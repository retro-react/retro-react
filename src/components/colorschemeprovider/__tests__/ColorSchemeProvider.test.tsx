import { ThemeProvider } from '@emotion/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { ColorSchemeProvider, useColorScheme } from '..';
import { SYS } from '../../../constants/system';
import {
	type ColorScheme,
	colorSchemeNames,
	colorSchemes,
	colorSchemeVariables,
	getColorSchemeVariables,
} from '../../../themes/colorSchemes';
import defaultTheme from '../../../themes/defaultTheme';
import getColorScheme, { getTitleColor } from '../../../utils/getColorScheme';
import { Button } from '../../button';
import { Modal } from '../../modal';
import { Tooltip } from '../../tooltip';

/** The value of a custom property on the nearest ancestor that sets it. */
const inherited = (element: Element | null, name: string): string => {
	// Custom properties are read off the style attribute of each ancestor.
	// eslint-disable-next-line testing-library/no-node-access
	for (let node = element; node; node = node.parentElement) {
		const value = (node as HTMLElement).style.getPropertyValue(name);
		if (value) return value;
	}
	return '';
};

describe('ColorSchemeProvider', () => {
	it('sets the scheme as custom properties on its subtree', () => {
		render(
			<ColorSchemeProvider scheme={colorSchemes.brick}>
				<Button>OK</Button>
			</ColorSchemeProvider>,
		);
		const button = screen.getByRole('button', { name: 'OK' });
		expect(inherited(button, '--retro-button-face')).toBe(
			colorSchemes.brick.buttonFace,
		);
		expect(inherited(button, '--retro-active-title')).toBe(
			colorSchemes.brick.activeTitle,
		);
	});

	it('adds no box to the layout and forwards ref, className and style', () => {
		const ref = React.createRef<HTMLDivElement>();
		render(
			<ColorSchemeProvider
				ref={ref}
				scheme={colorSchemes.rose}
				className="mine"
				style={{ color: 'red' }}
				data-testid="provider"
			>
				content
			</ColorSchemeProvider>,
		);
		const root = screen.getByTestId('provider');
		expect(ref.current).toBe(root);
		expect(root).toHaveClass('colorschemeprovider-root', 'retro-ui', 'mine');
		expect(root.style.display).toBe('contents');
		expect(root.style.color).toBe('red');
	});

	it('lets a nested provider override the outer one', () => {
		render(
			<ColorSchemeProvider scheme={colorSchemes.brick}>
				<Button>Outer</Button>
				<ColorSchemeProvider scheme={colorSchemes.lilac}>
					<Button>Inner</Button>
				</ColorSchemeProvider>
			</ColorSchemeProvider>,
		);
		expect(
			inherited(
				screen.getByRole('button', { name: 'Outer' }),
				'--retro-highlight',
			),
		).toBe(colorSchemes.brick.highlight);
		expect(
			inherited(
				screen.getByRole('button', { name: 'Inner' }),
				'--retro-highlight',
			),
		).toBe(colorSchemes.lilac.highlight);
	});

	it('keeps the outer entries a nested partial scheme leaves out', () => {
		const Probe = () => {
			const scheme = useColorScheme();
			return <output>{`${scheme?.buttonFace} ${scheme?.highlight}`}</output>;
		};
		render(
			<ColorSchemeProvider scheme={colorSchemes.brick}>
				<ColorSchemeProvider scheme={{ highlight: '#ff00ff' }}>
					<Probe />
				</ColorSchemeProvider>
			</ColorSchemeProvider>,
		);
		const probe = screen.getByRole('status');
		expect(probe).toHaveTextContent(`${colorSchemes.brick.buttonFace} #ff00ff`);
		expect(inherited(probe, '--retro-highlight')).toBe('#ff00ff');
		expect(inherited(probe, '--retro-button-face')).toBe(
			colorSchemes.brick.buttonFace,
		);
	});

	it('gives a portalled dialog the scheme of the tree that opened it', async () => {
		render(
			<>
				<ColorSchemeProvider scheme={colorSchemes.eggplant}>
					<Modal open title="Themed">
						Inside
					</Modal>
				</ColorSchemeProvider>
				<Modal open title="Plain">
					Outside
				</Modal>
			</>,
		);
		const themed = await screen.findByRole('dialog', { name: 'Themed' });
		// The dialog is not inside the provider's element.
		// eslint-disable-next-line testing-library/no-node-access
		expect(themed.closest('.colorschemeprovider-root')).toBeNull();
		expect(inherited(themed, '--retro-button-face')).toBe(
			colorSchemes.eggplant.buttonFace,
		);
		expect(inherited(themed, '--retro-active-title')).toBe(
			colorSchemes.eggplant.activeTitle,
		);

		const plain = await screen.findByRole('dialog', { name: 'Plain' });
		expect(inherited(plain, '--retro-button-face')).toBe('');
	});

	it('gives a portalled tooltip the scheme and follows a scheme change', async () => {
		const { rerender } = render(
			<ColorSchemeProvider scheme={colorSchemes.highContrastBlack}>
				<Tooltip label="Hint">
					<Button>Hover</Button>
				</Tooltip>
			</ColorSchemeProvider>,
		);
		await userEvent.hover(screen.getByRole('button', { name: 'Hover' }));
		const tooltip = await screen.findByRole('tooltip');
		expect(inherited(tooltip, '--retro-info-bk')).toBe(
			colorSchemes.highContrastBlack.infoBk,
		);
		expect(inherited(tooltip, '--retro-info-text')).toBe(
			colorSchemes.highContrastBlack.infoText,
		);

		rerender(
			<ColorSchemeProvider scheme={colorSchemes.wheat}>
				<Tooltip label="Hint">
					<Button>Hover</Button>
				</Tooltip>
			</ColorSchemeProvider>,
		);
		expect(inherited(screen.getByRole('tooltip'), '--retro-info-bk')).toBe(
			colorSchemes.wheat.infoBk,
		);
	});

	it('accepts a custom scheme', () => {
		const custom: ColorScheme = {
			...colorSchemes.windowsStandard,
			buttonFace: 'rebeccapurple',
			buttonText: 'rgb(255 255 255)',
		};
		render(
			<ColorSchemeProvider scheme={custom}>
				<Button>Custom</Button>
			</ColorSchemeProvider>,
		);
		const button = screen.getByRole('button', { name: 'Custom' });
		expect(inherited(button, '--retro-button-face')).toBe('rebeccapurple');
		expect(inherited(button, '--retro-button-text')).toBe('rgb(255 255 255)');
	});

	it('sets no variables when there is no provider', async () => {
		render(
			<>
				<Button>Bare</Button>
				<Modal open title="Bare dialog">
					Body
				</Modal>
			</>,
		);
		const dialog = await screen.findByRole('dialog', { name: 'Bare dialog' });
		for (const name of Object.values(colorSchemeVariables)) {
			expect(
				inherited(screen.getByRole('button', { name: 'Bare' }), name),
			).toBe('');
			expect(inherited(dialog, name)).toBe('');
		}
		expect(document.documentElement.getAttribute('style')).toBeNull();
	});
});

describe('getColorSchemeVariables', () => {
	it('returns one custom property per entry of the scheme', () => {
		const variables = getColorSchemeVariables(colorSchemes.marine);
		for (const key of Object.keys(
			colorSchemeVariables,
		) as (keyof ColorScheme)[]) {
			expect(variables[colorSchemeVariables[key]]).toBe(
				colorSchemes.marine[key],
			);
		}
		expect(variables['--retro-button-face']).toBe('#88c0b8');
	});

	it('leaves out what a partial scheme leaves out', () => {
		expect(getColorSchemeVariables({ highlight: '#123456' })).toEqual({
			'--retro-highlight': '#123456',
		});
	});

	it('embosses disabled text only when GrayText is the shadow colour', () => {
		expect(
			getColorSchemeVariables(colorSchemes.rose)['--retro-gray-text-shadow'],
		).toBe(colorSchemes.rose.buttonHighlight);
		expect(
			getColorSchemeVariables(colorSchemes.highContrastBlack)[
				'--retro-gray-text-shadow'
			],
		).toBe('transparent');
	});

	it('picks black icon labels for a light desktop', () => {
		expect(
			getColorSchemeVariables(colorSchemes.highContrastWhite)[
				'--retro-desktop-text'
			],
		).toBe('#000000');
		expect(
			getColorSchemeVariables(colorSchemes.windowsStandard)[
				'--retro-desktop-text'
			],
		).toBe('#ffffff');
	});
});

describe('colorSchemes', () => {
	it('has a complete set of colours and a name for every scheme', () => {
		const keys = Object.keys(colorSchemeVariables).sort();
		expect(Object.keys(colorSchemes).length).toBeGreaterThanOrEqual(12);
		for (const [name, scheme] of Object.entries(colorSchemes)) {
			expect(Object.keys(scheme).sort()).toEqual(keys);
			expect(colorSchemeNames[name as keyof typeof colorSchemes]).toBeTruthy();
			for (const value of Object.values(scheme)) {
				expect(value).toMatch(/^#[0-9a-f]{6}$/);
			}
		}
	});

	it('falls back to Windows Standard when no scheme is applied', () => {
		for (const key of Object.keys(
			colorSchemeVariables,
		) as (keyof ColorScheme)[]) {
			expect(SYS[key]).toBe(
				`var(${colorSchemeVariables[key]}, ${colorSchemes.windowsStandard[key]})`,
			);
		}
	});
});

describe('primary and the colour scheme', () => {
	it('follows the scheme unless the theme overrides it', () => {
		expect(getColorScheme('primary')).toBe(SYS.highlight);
		expect(getTitleColor('primary')).toBe(SYS.activeTitle);
		// Passing the default theme is not an override.
		expect(getColorScheme('primary', defaultTheme)).toBe(SYS.highlight);
		const theme = {
			...defaultTheme,
			colors: { ...defaultTheme.colors, primary: '#ff0000' },
		};
		expect(getColorScheme('primary', theme)).toBe('#ff0000');
		expect(getTitleColor('primary', theme)).toBe('#ff0000');
		expect(getColorScheme('error', theme)).toBe(defaultTheme.colors.error);
	});

	it('still renders under a ThemeProvider with an overridden primary', () => {
		const theme = {
			...defaultTheme,
			colors: { ...defaultTheme.colors, primary: '#ff0000' },
		};
		render(
			<ThemeProvider theme={theme}>
				<ColorSchemeProvider scheme={colorSchemes.teal}>
					<Modal open title="Both">
						Body
					</Modal>
				</ColorSchemeProvider>
			</ThemeProvider>,
		);
		expect(screen.getByRole('dialog', { name: 'Both' })).toBeInTheDocument();
	});
});

describe('glyph images', () => {
	const decoded = (value?: string) => decodeURIComponent(value ?? '');

	it('are redrawn in the colours of a complete scheme', () => {
		const variables = getColorSchemeVariables(colorSchemes.highContrastBlack);
		// The close cross takes the button text colour, white in this scheme.
		expect(decoded(variables['--retro-glyph-close'])).toContain(
			`fill='${colorSchemes.highContrastBlack.buttonText}'`,
		);
		expect(decoded(variables['--retro-glyph-tick'])).toContain(
			`fill='${colorSchemes.highContrastBlack.windowText}'`,
		);
		expect(variables['--retro-glyph-drop-19-rest']).toMatch(/^url\("data:/);
	});

	it('match the built-in images for Windows Standard', () => {
		const variables = getColorSchemeVariables(colorSchemes.windowsStandard);
		expect(decoded(variables['--retro-glyph-close'])).toContain(
			"fill='#000000'",
		);
		expect(decoded(variables['--retro-glyph-scrollbar-track'])).toContain(
			"fill='#ffffff'",
		);
	});

	it('use one colour for the scrollbar track unless highlight and window match', () => {
		const track = decoded(
			getColorSchemeVariables(colorSchemes.brick)[
				'--retro-glyph-scrollbar-track'
			],
		);
		expect(track).toContain(`fill='${colorSchemes.brick.scrollbar}'`);
		expect(track).not.toContain(`fill='${colorSchemes.brick.buttonFace}'`);
	});

	it('are left out of a partial scheme', () => {
		const names = Object.keys(getColorSchemeVariables({ buttonText: '#fff' }));
		expect(names.some((name) => name.startsWith('--retro-glyph-'))).toBe(false);
	});

	it('reach the subtree of a provider', () => {
		render(
			<ColorSchemeProvider scheme={colorSchemes.plum}>
				<Button>Plum</Button>
			</ColorSchemeProvider>,
		);
		expect(
			decoded(
				inherited(
					screen.getByRole('button', { name: 'Plum' }),
					'--retro-glyph-arrow-down',
				),
			),
		).toContain(`fill='${colorSchemes.plum.buttonText}'`);
	});
});
