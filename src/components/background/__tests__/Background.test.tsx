import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Background } from '../Background';

describe('Background', () => {
	it('renders its children inside the root', () => {
		render(
			<Background data-testid="bg">
				<p>Content</p>
			</Background>,
		);
		expect(screen.getByTestId('bg')).toContainElement(
			screen.getByText('Content'),
		);
	});

	it('keeps the root classes when the consumer passes className', () => {
		render(<Background className="mine" data-testid="bg" />);
		expect(screen.getByTestId('bg')).toHaveClass(
			'background-root',
			'retro-ui',
			'mine',
		);
	});

	it('forwards the ref, id and extra props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(<Background ref={ref} id="page" data-testid="bg" />);
		expect(ref.current).toBe(screen.getByTestId('bg'));
		expect(ref.current).toHaveAttribute('id', 'page');
	});

	it('does not leak the background props to the DOM', () => {
		render(
			<Background
				data-testid="bg"
				backgroundImage="/stars.png"
				backgroundRepeat="no-repeat"
				backgroundSize="cover"
				backgroundPosition="center center"
			/>,
		);
		const root = screen.getByTestId('bg');
		expect(root.getAttributeNames().sort()).toEqual(['class', 'data-testid']);
	});
});
