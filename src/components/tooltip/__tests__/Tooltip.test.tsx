import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Tooltip } from '../Tooltip';

const rect = (left: number, top: number, width: number, height: number) =>
	({
		left,
		top,
		width,
		height,
		right: left + width,
		bottom: top + height,
		x: left,
		y: top,
		toJSON: () => ({}),
	}) as DOMRect;

// A plain function component: it cannot take a ref.
const PlainButton = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
	<button {...props}>Save</button>
);

describe('Tooltip', () => {
	beforeEach(() => {
		vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
			function (this: Element) {
				if (this.tagName === 'BUTTON') return rect(100, 100, 50, 20);
				if (this.getAttribute('role') === 'tooltip') return rect(0, 0, 40, 10);
				return rect(0, 0, 0, 0);
			},
		);
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('positions itself against a plain function-component child', async () => {
		render(
			<Tooltip label="Save the file" delay={0}>
				<PlainButton />
			</Tooltip>,
		);
		await userEvent.hover(screen.getByRole('button'));
		const tooltip = await screen.findByRole('tooltip');
		await waitFor(() => expect(tooltip).toHaveStyle({ top: '80px' }));
		expect(tooltip).toHaveStyle({ left: '105px' });
	});

	it('describes the child and keeps its existing description', () => {
		render(
			<Tooltip label="Save the file">
				<button aria-describedby="hint">Save</button>
			</Tooltip>,
		);
		const describedBy = screen
			.getByRole('button')
			.getAttribute('aria-describedby');
		expect(describedBy).toMatch(/^hint /);
	});

	it('forwards its ref to the wrapper and composes consumer handlers', async () => {
		const ref = createRef<HTMLDivElement>();
		const onMouseEnter = vi.fn();
		render(
			<Tooltip label="Tip" delay={0} ref={ref} onMouseEnter={onMouseEnter}>
				<button>Save</button>
			</Tooltip>,
		);
		expect(ref.current).toContainElement(screen.getByRole('button'));
		await userEvent.hover(screen.getByRole('button'));
		expect(onMouseEnter).toHaveBeenCalledTimes(1);
		await waitFor(() =>
			expect(screen.getByRole('tooltip')).toHaveAttribute('data-state', 'open'),
		);
	});
});

describe('Tooltip visibility', () => {
	it('shows on keyboard focus and hides on blur and on Escape', async () => {
		render(
			<Tooltip label="Tip">
				<button>Save</button>
			</Tooltip>,
		);
		const tooltip = screen.getByRole('tooltip', { hidden: true });
		expect(tooltip).toHaveAttribute('data-state', 'closed');

		await userEvent.tab();
		expect(tooltip).toHaveAttribute('data-state', 'open');
		await userEvent.keyboard('{Escape}');
		expect(tooltip).toHaveAttribute('data-state', 'closed');

		await userEvent.tab({ shift: true });
		await userEvent.tab();
		expect(tooltip).toHaveAttribute('data-state', 'open');
		await userEvent.tab();
		expect(tooltip).toHaveAttribute('data-state', 'closed');
	});

	it('stays hidden when the consumer onFocus prevents the default', async () => {
		const onFocus = vi.fn((event: React.FocusEvent) => event.preventDefault());
		render(
			<Tooltip label="Tip" onFocus={onFocus}>
				<button>Save</button>
			</Tooltip>,
		);
		await userEvent.tab();
		expect(onFocus).toHaveBeenCalledTimes(1);
		expect(screen.getByRole('tooltip', { hidden: true })).toHaveAttribute(
			'data-state',
			'closed',
		);
	});
});
