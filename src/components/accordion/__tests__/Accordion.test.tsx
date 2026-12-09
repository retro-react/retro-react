import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from '../Accordion';

describe('Accordion', () => {
	it('hides closed content so it cannot be tabbed to', async () => {
		render(
			<Accordion title="Settings">
				<a href="/inside">Inside link</a>
			</Accordion>,
		);
		expect(screen.getByText('Inside link')).not.toBeVisible();

		await userEvent.tab();
		expect(screen.getByRole('button', { name: /Settings/ })).toHaveFocus();
		await userEvent.tab();
		expect(screen.getByText('Inside link')).not.toHaveFocus();
	});

	it('shows content once opened', async () => {
		render(
			<Accordion title="Settings">
				<a href="/inside">Inside link</a>
			</Accordion>,
		);
		await userEvent.click(screen.getByRole('button', { name: /Settings/ }));
		expect(screen.getByText('Inside link')).toBeVisible();
	});

	it('does not submit a surrounding form', () => {
		render(<Accordion title="Settings">Body</Accordion>);
		expect(screen.getByRole('button', { name: /Settings/ })).toHaveAttribute(
			'type',
			'button',
		);
	});

	it('uses a custom expand icon without a collapse icon', () => {
		render(
			<Accordion title="Settings" expandIcon="+">
				Body
			</Accordion>,
		);
		expect(screen.getByRole('button')).toHaveTextContent('+');
	});
});

describe('Accordion open state', () => {
	it('reports changes through onToggle and onOpenChange', async () => {
		const onToggle = vi.fn();
		const onOpenChange = vi.fn();
		render(
			<Accordion
				title="Settings"
				onToggle={onToggle}
				onOpenChange={onOpenChange}
			>
				Body
			</Accordion>,
		);
		const header = screen.getByRole('button', { name: /Settings/ });
		expect(header).toHaveAttribute('aria-expanded', 'false');
		await userEvent.click(header);
		expect(header).toHaveAttribute('aria-expanded', 'true');
		expect(onToggle).toHaveBeenLastCalledWith(true);
		expect(onOpenChange).toHaveBeenLastCalledWith(true);

		header.focus();
		await userEvent.keyboard('{Enter}');
		expect(onToggle).toHaveBeenLastCalledWith(false);
		await userEvent.keyboard(' ');
		expect(onToggle).toHaveBeenLastCalledWith(true);
		expect(onToggle).toHaveBeenCalledTimes(3);
		expect(onOpenChange).toHaveBeenCalledTimes(3);
	});

	it('starts open with defaultOpen and links the header to its region', () => {
		render(
			<Accordion title="Settings" defaultOpen>
				Body
			</Accordion>,
		);
		const header = screen.getByRole('button', { name: /Settings/ });
		const region = screen.getByRole('region');
		expect(header).toHaveAttribute('aria-expanded', 'true');
		expect(header).toHaveAttribute('aria-controls', region.id);
		expect(region).toHaveAttribute('aria-labelledby', header.id);
	});

	it('leaves the state to the consumer when controlled', async () => {
		const onToggle = vi.fn();
		render(
			<Accordion title="Settings" open={false} onToggle={onToggle}>
				Body
			</Accordion>,
		);
		const header = screen.getByRole('button', { name: /Settings/ });
		await userEvent.click(header);
		expect(onToggle).toHaveBeenCalledWith(true);
		expect(header).toHaveAttribute('aria-expanded', 'false');
	});

	it('does not toggle while disabled or loading', async () => {
		const onToggle = vi.fn();
		const { rerender } = render(
			<Accordion title="Settings" disabled onToggle={onToggle}>
				Body
			</Accordion>,
		);
		const header = screen.getByRole('button', { name: /Settings/ });
		expect(header).toBeDisabled();
		await userEvent.click(header);

		rerender(
			<Accordion title="Settings" loading defaultOpen onToggle={onToggle}>
				Body
			</Accordion>,
		);
		await userEvent.click(header);
		expect(onToggle).not.toHaveBeenCalled();
		expect(screen.getByText('Loading...')).toBeInTheDocument();
	});
});
