import { ThemeProvider } from '@emotion/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { SYS } from '../../../constants/system';
import defaultTheme from '../../../themes/defaultTheme';
import { Text, TextVariant } from '../Text';

describe('Text', () => {
	it('renders a paragraph by default', () => {
		render(<Text>Hello</Text>);
		expect(screen.getByText('Hello').tagName).toBe('P');
	});

	it.each([1, 2, 3, 4, 5, 6])(
		'renders variant h%i as that heading',
		(level) => {
			render(<Text variant={`h${level}` as TextVariant}>Title</Text>);
			expect(
				screen.getByRole('heading', { level, name: 'Title' }),
			).toBeInTheDocument();
		},
	);

	it.each(['body1', 'body2', 'paragraph', 'small'] as const)(
		'renders variant %s as a paragraph',
		(variant) => {
			render(<Text variant={variant}>Body</Text>);
			expect(screen.getByText('Body').tagName).toBe('P');
		},
	);

	it('uses a colour the theme defines, even one equal to the default', () => {
		render(
			<ThemeProvider
				theme={{
					...defaultTheme,
					colors: { ...defaultTheme.colors, greyscale: '#c0c0c0' },
				}}
			>
				<Text color="greyscale">Themed</Text>
			</ThemeProvider>,
		);
		// The button face of the scheme, which is #c0c0c0 with no scheme.
		expect(screen.getByText('Themed')).toHaveStyle(`color: ${SYS.buttonFace}`);
		expect(SYS.buttonFace).toContain('#c0c0c0');
	});

	it('uses grey text for greyscale when the theme does not define it', () => {
		render(<Text color="greyscale">Plain</Text>);
		expect(screen.getByText('Plain')).toHaveStyle(`color: ${SYS.grayText}`);
	});

	it('draws warn text dark enough to read on white', () => {
		render(<Text color="warn">Warn</Text>);
		// #808000 is 4.2:1 on white, below 4.5:1. #707000 is 5.2:1.
		expect(screen.getByText('Warn')).toHaveStyle('color: rgb(112, 112, 0)');
	});

	it('keeps the root classes when the consumer passes className', () => {
		render(<Text className="mine">Hello</Text>);
		expect(screen.getByText('Hello')).toHaveClass(
			'text-root',
			'retro-ui',
			'mine',
		);
	});

	it('forwards the ref, id and event handlers to the root', async () => {
		const ref = createRef<HTMLDivElement>();
		const onClick = vi.fn();
		render(
			<Text ref={ref} id="intro" onClick={onClick}>
				Hello
			</Text>,
		);
		expect(ref.current).toBe(screen.getByText('Hello'));
		expect(ref.current).toHaveAttribute('id', 'intro');
		await userEvent.click(screen.getByText('Hello'));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('does not leak its style props to the DOM', () => {
		render(
			<Text color="primary" align="center" bevel blink>
				Hello
			</Text>,
		);
		expect(screen.getByText('Hello').getAttributeNames()).toEqual(['class']);
	});
});
