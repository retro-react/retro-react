import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Scrollbar } from '../Scrollbar';

describe('Scrollbar', () => {
	it('renders its children inside the root', () => {
		render(
			<Scrollbar data-testid="scroll">
				<p>Content</p>
			</Scrollbar>,
		);
		expect(screen.getByTestId('scroll')).toContainElement(
			screen.getByText('Content'),
		);
	});

	it('uses the default variant classes', () => {
		render(<Scrollbar data-testid="scroll" />);
		expect(screen.getByTestId('scroll')).toHaveClass(
			'scrollbar-root',
			'scrollbar--default',
			'retro-ui',
		);
	});

	it('sets the variant classes next to the consumer className', () => {
		render(<Scrollbar variant="terminal" className="mine" data-testid="s" />);
		expect(screen.getByTestId('s')).toHaveClass(
			'scrollbar-root',
			'scrollbar--terminal',
			'terminal',
			'retro-ui',
			'mine',
		);
	});

	it('forwards the ref, id and extra props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(<Scrollbar ref={ref} id="pane" data-testid="scroll" />);
		expect(ref.current).toBe(screen.getByTestId('scroll'));
		expect(ref.current).toHaveAttribute('id', 'pane');
	});
});
