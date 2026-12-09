import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Pager } from '../Pager';

describe('Pager', () => {
	it('keeps only the current message in the live region', async () => {
		render(<Pager messages={['ONE', 'TWO', 'THREE']} />);
		expect(screen.getByText('ONE')).toBeInTheDocument();
		expect(screen.queryByText('TWO')).not.toBeInTheDocument();
		expect(screen.queryByText('THREE')).not.toBeInTheDocument();

		await userEvent.click(screen.getByText('NEXT ▶'));
		expect(screen.getByText('TWO')).toBeInTheDocument();
		expect(screen.queryByText('ONE')).not.toBeInTheDocument();

		await userEvent.click(screen.getByText('◀ PREV'));
		await userEvent.click(screen.getByText('◀ PREV'));
		expect(screen.getByText('THREE')).toBeInTheDocument();
		expect(screen.queryByText('ONE')).not.toBeInTheDocument();
	});

	it('reports the new index and wraps at both ends', async () => {
		const onButtonPress = vi.fn();
		render(<Pager messages={['ONE', 'TWO']} onButtonPress={onButtonPress} />);
		await userEvent.click(screen.getByRole('button', { name: '◀ PREV' }));
		expect(onButtonPress).toHaveBeenLastCalledWith(1);
		await userEvent.click(screen.getByRole('button', { name: 'NEXT ▶' }));
		expect(onButtonPress).toHaveBeenLastCalledWith(0);
		expect(screen.getByText('1 / 2')).toBeInTheDocument();
	});

	it('can be driven from the keyboard', async () => {
		render(<Pager messages={['ONE', 'TWO']} />);
		await userEvent.tab();
		await userEvent.tab();
		expect(screen.getByRole('button', { name: 'NEXT ▶' })).toHaveFocus();
		await userEvent.keyboard('{Enter}');
		expect(screen.getByText('TWO')).toBeInTheDocument();
	});

	it('disables the buttons and shows 0 / 0 without messages', () => {
		render(<Pager messages={[]} />);
		expect(screen.getByRole('button', { name: '◀ PREV' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'NEXT ▶' })).toBeDisabled();
		expect(screen.getByText('0 / 0')).toBeInTheDocument();
	});

	it('goes back to the first message when the list shrinks', async () => {
		const { rerender } = render(<Pager messages={['ONE', 'TWO', 'THREE']} />);
		await userEvent.click(screen.getByText('NEXT ▶'));
		await userEvent.click(screen.getByText('NEXT ▶'));
		expect(screen.getByText('THREE')).toBeInTheDocument();

		rerender(<Pager messages={['ONE', 'TWO']} />);
		expect(screen.getByText('ONE')).toBeInTheDocument();
		expect(screen.getByText('1 / 2')).toBeInTheDocument();

		rerender(<Pager messages={['ONE', 'TWO', 'THREE']} />);
		expect(screen.getByText('ONE')).toBeInTheDocument();
	});

	it('renders custom labels and page indicator', () => {
		render(
			<Pager
				messages={['UNO', 'DOS']}
				deviceLabel="BEEP"
				prevLabel="ANTERIOR"
				nextLabel="SIGUIENTE"
				renderPageIndicator={(current, total) => `${current} de ${total}`}
			/>,
		);
		expect(screen.getByText('BEEP')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'ANTERIOR' })).toBeEnabled();
		expect(screen.getByRole('button', { name: 'SIGUIENTE' })).toBeEnabled();
		expect(screen.getByText('1 de 2')).toBeInTheDocument();
	});

	it('announces the message through a polite live region', () => {
		render(<Pager messages={['ONE']} />);
		// eslint-disable-next-line testing-library/no-node-access
		expect(screen.getByText('ONE').parentElement).toHaveAttribute(
			'aria-live',
			'polite',
		);
	});

	it('forwards the ref and keeps the root classes', () => {
		const ref = createRef<HTMLDivElement>();
		render(<Pager ref={ref} className="mine" messages={['ONE']} />);
		expect(ref.current).toHaveClass('pager-root', 'retro-ui', 'mine');
	});
});
