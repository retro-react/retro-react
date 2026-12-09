import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Badge } from '../Badge';

describe('Badge', () => {
	it('does not leak an sx attribute onto DOM children', () => {
		render(
			<Badge badgeContent={3}>
				<button>Inbox</button>
			</Badge>,
		);
		expect(screen.getByRole('button', { name: 'Inbox' })).not.toHaveAttribute(
			'sx',
		);
		expect(screen.getByText('3')).toBeInTheDocument();
	});
});

describe('Badge visibility', () => {
	it('hides a zero count unless showZero is set', () => {
		const { rerender } = render(<Badge badgeContent={0}>Inbox</Badge>);
		expect(screen.queryByText('0')).not.toBeInTheDocument();
		rerender(
			<Badge badgeContent={0} showZero>
				Inbox
			</Badge>,
		);
		expect(screen.getByText('0')).toBeInTheDocument();
	});

	it('hides when there is no content and shows text content', () => {
		const { rerender } = render(<Badge>Inbox</Badge>);
		// eslint-disable-next-line testing-library/no-node-access
		expect(document.querySelector('.badge-root')).toBeNull();
		rerender(<Badge badgeContent="NEW">Inbox</Badge>);
		expect(screen.getByText('NEW')).toHaveClass('badge-root', 'retro-ui');
	});

	it('puts the ref, id and class name on the badge itself', () => {
		const ref = createRef<HTMLSpanElement>();
		render(
			<Badge ref={ref} id="count" className="mine" badgeContent={3}>
				Inbox
			</Badge>,
		);
		expect(ref.current).toBe(screen.getByText('3'));
		expect(ref.current).toHaveAttribute('id', 'count');
		expect(ref.current).toHaveClass('mine');
	});
});
