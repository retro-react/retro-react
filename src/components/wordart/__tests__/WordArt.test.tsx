// The parts under test have no role or text of their own, so these tests
// read the DOM directly.
/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { WordArt } from '../WordArt';

describe('WordArt', () => {
	it('renders its children and the root classes', () => {
		render(
			<WordArt className="mine" data-testid="art">
				Retro
			</WordArt>,
		);
		const root = screen.getByTestId('art');
		expect(root).toHaveTextContent('Retro');
		expect(root).toHaveClass('wordart-root', 'retro-ui', 'mine');
		expect(root.children).toHaveLength(0);
	});

	it('forwards the ref and extra props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<WordArt ref={ref} id="title" artStyle="rainbow">
				Retro
			</WordArt>,
		);
		expect(ref.current).toHaveAttribute('id', 'title');
	});

	it('gives screen readers the arch text as one string', () => {
		render(
			<WordArt artStyle="arch" data-testid="art">
				HI YOU
			</WordArt>,
		);
		const root = screen.getByTestId('art');
		const letters = root.querySelectorAll('span[aria-hidden="true"]');
		expect(letters).toHaveLength(6);
		expect(letters[0]).toHaveTextContent('H');

		const readable = screen.getByText('HI YOU');
		expect(readable).not.toHaveAttribute('aria-hidden');
		// Last, so the nth-child rules still match the letters.
		expect(root.lastElementChild).toBe(readable);
	});

	it('leaves non-string children alone in the arch style', () => {
		render(
			<WordArt artStyle="arch" data-testid="art">
				<em>Retro</em>
			</WordArt>,
		);
		const root = screen.getByTestId('art');
		expect(root.children).toHaveLength(1);
		expect(root.firstElementChild?.tagName).toBe('EM');
	});
});
