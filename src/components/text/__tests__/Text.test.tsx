import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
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
