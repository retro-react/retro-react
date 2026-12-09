import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Box } from '../Box';

describe('Box', () => {
	it('renders a div with the root classes and spreads the rest', () => {
		render(
			<Box className="mine" data-testid="box" aria-label="Panel">
				Content
			</Box>,
		);
		const box = screen.getByTestId('box');
		expect(box.tagName).toBe('DIV');
		expect(box).toHaveClass('box-root', 'retro-ui', 'mine');
		expect(box).toHaveAttribute('aria-label', 'Panel');
		expect(box).toHaveTextContent('Content');
	});

	it('renders as another element and forwards the ref to it', () => {
		const ref = createRef<HTMLElement>();
		render(
			<Box as="section" ref={ref} id="main-panel">
				Content
			</Box>,
		);
		expect(ref.current?.tagName).toBe('SECTION');
		expect(ref.current).toHaveAttribute('id', 'main-panel');
	});

	it('lets a consumer style win over the built-in padding', () => {
		render(
			<Box data-testid="box" style={{ padding: 0 }}>
				Content
			</Box>,
		);
		expect(screen.getByTestId('box')).toHaveStyle('padding: 0px');
	});
});
