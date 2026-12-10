import type { Preview } from '@storybook/react-vite';
import { INITIAL_VIEWPORTS } from 'storybook/viewport';

const preview: Preview = {
	// Every component gets a Docs page with its description and a props table
	// generated from the TypeScript props. Overview and showcase stories opt
	// out with '!autodocs'.
	tags: ['autodocs'],
	parameters: {
		viewport: {
			viewports: INITIAL_VIEWPORTS,
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/,
			},
		},
		backgrounds: {
			default: 'White',
			values: [
				{ name: 'White', value: '#ffffff' },
				{ name: 'Win95 grey', value: '#c0c0c0' },
				{ name: 'Win95 navy', value: '#000080' },
				{ name: 'CRT black', value: '#000000' },
				{ name: 'Terminal green', value: '#002200' },
				{ name: 'Amber', value: '#221100' },
			],
		},
	},
};

export default preview;
