import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Container } from '../Container';

describe('Container', () => {
	it('forwards its ref, merges class names and spreads the rest', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Container ref={ref} className="mine" id="page" data-testid="container">
				Content
			</Container>,
		);
		const container = screen.getByTestId('container');
		expect(ref.current).toBe(container);
		expect(container).toHaveClass('container-root', 'retro-ui', 'mine');
		expect(container).not.toHaveClass('container-fluid');
		expect(container).toHaveAttribute('id', 'page');
	});

	it('marks the fluid container and still forwards the ref', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Container fluid ref={ref}>
				Content
			</Container>,
		);
		expect(ref.current).toHaveClass('container-root', 'container-fluid');
		expect(ref.current).toHaveTextContent('Content');
	});
});
