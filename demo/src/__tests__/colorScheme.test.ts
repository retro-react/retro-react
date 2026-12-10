import {
	colorSchemes,
	currentColorScheme,
	setColorScheme,
} from '../colorScheme';

describe('colorScheme', () => {
	it('offers the library schemes with Windows Standard first', () => {
		expect(colorSchemes[0]).toBe('Windows Standard');
		expect(colorSchemes).toContain('Brick');
	});

	it('puts the scheme variables on the page', () => {
		setColorScheme('Brick');
		const style = document.documentElement.style;
		expect(currentColorScheme()).toBe('Brick');
		expect(style.getPropertyValue('--retro-button-face')).not.toBe('');
		const brick = style.getPropertyValue('--retro-button-face');

		setColorScheme('Windows Standard');
		expect(style.getPropertyValue('--retro-button-face')).not.toBe(brick);
	});

	it('falls back to the default for a name it does not know', () => {
		setColorScheme('Standard');
		expect(currentColorScheme()).toBe('Windows Standard');
	});
});
