import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Popover, PopoverButton, PopoverContent } from '../Popover';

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

describe('Popover', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('keeps the props and ref given to PopoverContent', async () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Popover>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent
					ref={ref}
					id="my-popover"
					className="custom"
					data-testid="content"
					style={{ color: 'red' }}
				>
					Hello
				</PopoverContent>
			</Popover>,
		);
		const trigger = screen.getByRole('button', { name: 'Open' });
		await userEvent.click(trigger);

		const content = await screen.findByTestId('content');
		expect(content).toHaveClass('popover-content-root', 'custom');
		expect(content).toHaveAttribute('id', 'my-popover');
		expect(content.style.color).toBe('red');
		expect(content.style.position).toBe('fixed');
		expect(ref.current).toBe(content);
		expect(trigger).toHaveAttribute('aria-controls', 'my-popover');
	});

	it('runs the trigger onClick and ref and still toggles', async () => {
		const onClick = vi.fn();
		const ref = createRef<HTMLButtonElement>();
		render(
			<Popover>
				<PopoverButton ref={ref} onClick={onClick}>
					Open
				</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		const trigger = screen.getByRole('button', { name: 'Open' });
		expect(ref.current).toBe(trigger);

		await userEvent.click(trigger);
		expect(onClick).toHaveBeenCalledTimes(1);
		expect(await screen.findByText('Hello')).toBeInTheDocument();

		await userEvent.click(trigger);
		expect(onClick).toHaveBeenCalledTimes(2);
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
	});

	it.each([
		['bottom', { top: 140, left: 50 }],
		['top', { top: 30, left: 50 }],
		['right', { top: 85, left: 210 }],
		['left', { top: 85, left: -110 }],
	] as const)('places the content on the %s', async (position, expected) => {
		// Trigger: 100x30 at (100, 100). Content: 200x60.
		vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
			function (this: HTMLElement) {
				return this.classList.contains('popover-content-root')
					? rect(0, 0, 200, 60)
					: rect(100, 100, 100, 30);
			},
		);

		render(
			<Popover position={position}>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'Open' }));

		const content = await screen.findByText('Hello');
		await waitFor(() => expect(content.style.visibility).toBe(''));
		expect(content).toHaveStyle({
			top: `${expected.top}px`,
			left: `${expected.left}px`,
		});
		expect(content.style.transform).toBe('none');
	});
});

describe('Popover open state', () => {
	it('starts open with defaultOpen and still closes itself', async () => {
		const onOpenChange = vi.fn();
		render(
			<Popover defaultOpen onOpenChange={onOpenChange}>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		expect(await screen.findByText('Hello')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Open' })).toHaveAttribute(
			'aria-expanded',
			'true',
		);
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
		expect(onOpenChange).toHaveBeenCalledWith(false);
	});

	it('follows a controlled isOpen and only reports changes', async () => {
		const onOpenChange = vi.fn();
		render(
			<Popover isOpen={false} onOpenChange={onOpenChange}>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'Open' }));
		expect(onOpenChange).toHaveBeenCalledWith(true);
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
	});

	it('stays closed when the trigger onClick prevents the default', async () => {
		render(
			<Popover>
				<PopoverButton onClick={(event) => event.preventDefault()}>
					Open
				</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'Open' }));
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
	});

	it('returns focus to the trigger when Escape is pressed inside the content', async () => {
		render(
			<Popover>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>
					<button>Inside</button>
				</PopoverContent>
			</Popover>,
		);
		const trigger = screen.getByRole('button', { name: 'Open' });
		await userEvent.click(trigger);
		(await screen.findByRole('button', { name: 'Inside' })).focus();
		await userEvent.keyboard('{Escape}');
		expect(trigger).toHaveFocus();
	});

	it('closes on an outside click unless closeOnClickOutside is off', async () => {
		const { rerender } = render(
			<Popover defaultOpen closeOnClickOutside={false}>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		await screen.findByText('Hello');
		await userEvent.click(document.body);
		expect(screen.getByText('Hello')).toBeInTheDocument();

		rerender(
			<Popover defaultOpen>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>Hello</PopoverContent>
			</Popover>,
		);
		await userEvent.click(document.body);
		expect(screen.queryByText('Hello')).not.toBeInTheDocument();
	});
});

describe('Popover Escape inside the content', () => {
	it('lets a field in the popover keep Escape for itself', async () => {
		render(
			<Popover defaultOpen>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>
					<input
						aria-label="Search"
						onKeyDown={(event) => {
							if (event.key === 'Escape') event.preventDefault();
						}}
					/>
				</PopoverContent>
			</Popover>,
		);
		const input = await screen.findByLabelText('Search');
		input.focus();
		await userEvent.keyboard('{Escape}');
		expect(screen.getByLabelText('Search')).toBeInTheDocument();
	});

	it('closes on Escape from an ordinary element in the content', async () => {
		render(
			<Popover defaultOpen>
				<PopoverButton>Open</PopoverButton>
				<PopoverContent>
					<button>Inside</button>
				</PopoverContent>
			</Popover>,
		);
		(await screen.findByText('Inside')).focus();
		await userEvent.keyboard('{Escape}');
		expect(screen.queryByText('Inside')).not.toBeInTheDocument();
		expect(screen.getByText('Open')).toHaveFocus();
	});
});
