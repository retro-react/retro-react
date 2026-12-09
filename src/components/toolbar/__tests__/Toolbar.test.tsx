import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '../Toolbar';

const renderToolbar = (props: React.ComponentProps<typeof Toolbar> = {}) =>
	render(
		<Toolbar aria-label="Standard" {...props}>
			<ToolbarButton>New</ToolbarButton>
			<ToolbarButton disabled>Open</ToolbarButton>
			<ToolbarSeparator />
			<ToolbarButton>Save</ToolbarButton>
			<ToolbarButton active>Bold</ToolbarButton>
		</Toolbar>,
	);

const button = (name: string) => screen.getByRole('button', { name });

describe('Toolbar', () => {
	it('exposes a labelled toolbar with a separator', () => {
		renderToolbar();
		expect(screen.getByRole('toolbar', { name: 'Standard' })).toHaveClass(
			'toolbar-root',
			'retro-ui',
		);
		expect(screen.getByRole('separator')).toHaveAttribute(
			'aria-orientation',
			'vertical',
		);
	});

	it('has a single tab stop on the first enabled button', () => {
		renderToolbar();
		expect(button('New')).toHaveAttribute('tabindex', '0');
		expect(button('Save')).toHaveAttribute('tabindex', '-1');
		expect(button('Bold')).toHaveAttribute('tabindex', '-1');
	});

	it('moves focus with the arrow keys, skips disabled buttons and wraps', async () => {
		renderToolbar();
		await userEvent.tab();
		expect(button('New')).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		expect(button('Save')).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}{ArrowRight}');
		expect(button('New')).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(button('Bold')).toHaveFocus();
	});

	it('jumps to the ends with Home and End', async () => {
		renderToolbar();
		await userEvent.tab();
		await userEvent.keyboard('{End}');
		expect(button('Bold')).toHaveFocus();
		await userEvent.keyboard('{Home}');
		expect(button('New')).toHaveFocus();
	});

	it('moves the tab stop to the last focused button', async () => {
		renderToolbar();
		await userEvent.tab();
		await userEvent.keyboard('{ArrowRight}');
		expect(button('Save')).toHaveAttribute('tabindex', '0');
		expect(button('New')).toHaveAttribute('tabindex', '-1');
	});

	it('runs the consumer onKeyDown first and respects preventDefault', async () => {
		const onKeyDown = vi.fn((event: React.KeyboardEvent) =>
			event.preventDefault(),
		);
		renderToolbar({ onKeyDown });
		await userEvent.tab();
		await userEvent.keyboard('{ArrowRight}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(button('New')).toHaveFocus();
	});

	it('forwards its ref', () => {
		const ref = createRef<HTMLDivElement>();
		renderToolbar({ ref });
		expect(ref.current).toBe(screen.getByRole('toolbar'));
	});
});

describe('ToolbarButton', () => {
	it('reports the toggled state only when active is set', () => {
		renderToolbar();
		expect(button('Bold')).toHaveAttribute('aria-pressed', 'true');
		expect(button('New')).not.toHaveAttribute('aria-pressed');
		expect(button('New')).toHaveAttribute('type', 'button');
	});

	it('does not fire onClick when disabled', async () => {
		const onClick = vi.fn();
		render(
			<Toolbar>
				<ToolbarButton disabled onClick={onClick}>
					Open
				</ToolbarButton>
			</Toolbar>,
		);
		await userEvent.click(button('Open'));
		expect(onClick).not.toHaveBeenCalled();
	});
});

describe('Toolbar review fixes', () => {
	it('moves the tab stop when a button disables itself', async () => {
		const SelfDisabling = () => {
			const [disabled, setDisabled] = useState(false);
			return (
				<ToolbarButton disabled={disabled} onClick={() => setDisabled(true)}>
					Once
				</ToolbarButton>
			);
		};
		render(
			<Toolbar aria-label="Tools">
				<SelfDisabling />
				<ToolbarButton>Other</ToolbarButton>
			</Toolbar>,
		);
		await userEvent.click(screen.getByText('Once'));
		await waitFor(() =>
			expect(screen.getByText('Other')).toHaveAttribute('tabindex', '0'),
		);
	});
});
