import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { DesktopIcon } from '../DesktopIcon';

const icon = () => screen.getByRole('button', { name: 'My Computer' });

describe('DesktopIcon', () => {
	it('selects on a single click without opening', async () => {
		const onOpen = vi.fn();
		const onSelectionChange = vi.fn();
		render(
			<DesktopIcon
				label="My Computer"
				onOpen={onOpen}
				onSelectionChange={onSelectionChange}
			/>,
		);
		expect(icon()).toHaveAttribute('aria-pressed', 'false');
		await userEvent.click(icon());
		expect(icon()).toHaveAttribute('aria-pressed', 'true');
		expect(onSelectionChange).toHaveBeenCalledWith(true);
		expect(onOpen).not.toHaveBeenCalled();
	});

	it('opens on double click', async () => {
		const onOpen = vi.fn();
		render(<DesktopIcon label="My Computer" onOpen={onOpen} />);
		await userEvent.dblClick(icon());
		expect(onOpen).toHaveBeenCalledTimes(1);
	});

	it('opens on Enter without changing the selection', async () => {
		const onOpen = vi.fn();
		render(<DesktopIcon label="My Computer" onOpen={onOpen} />);
		icon().focus();
		await userEvent.keyboard('{Enter}');
		expect(onOpen).toHaveBeenCalledTimes(1);
		expect(icon()).toHaveAttribute('aria-pressed', 'false');
	});

	it('selects on Space', async () => {
		const onOpen = vi.fn();
		render(<DesktopIcon label="My Computer" onOpen={onOpen} />);
		icon().focus();
		await userEvent.keyboard(' ');
		expect(icon()).toHaveAttribute('aria-pressed', 'true');
		expect(onOpen).not.toHaveBeenCalled();
	});

	it('drops the selection when focus leaves', async () => {
		const onSelectionChange = vi.fn();
		render(
			<DesktopIcon
				label="My Computer"
				defaultSelected
				onSelectionChange={onSelectionChange}
			/>,
		);
		icon().focus();
		await userEvent.tab();
		expect(icon()).toHaveAttribute('aria-pressed', 'false');
		expect(onSelectionChange).toHaveBeenCalledWith(false);
	});

	it('stays as the consumer says when controlled', async () => {
		const onSelectionChange = vi.fn();
		render(
			<DesktopIcon
				label="My Computer"
				selected={false}
				onSelectionChange={onSelectionChange}
			/>,
		);
		await userEvent.click(icon());
		expect(onSelectionChange).toHaveBeenCalledWith(true);
		expect(icon()).toHaveAttribute('aria-pressed', 'false');
	});

	it('skips its own handling when the consumer prevents the event', async () => {
		const onOpen = vi.fn();
		render(
			<DesktopIcon
				label="My Computer"
				onOpen={onOpen}
				onClick={(event) => event.preventDefault()}
				onDoubleClick={(event) => event.preventDefault()}
			/>,
		);
		await userEvent.dblClick(icon());
		expect(onOpen).not.toHaveBeenCalled();
		expect(icon()).toHaveAttribute('aria-pressed', 'false');
	});

	it('forwards its ref and merges class names', () => {
		const ref = createRef<HTMLButtonElement>();
		render(<DesktopIcon ref={ref} className="custom" label="My Computer" />);
		expect(ref.current).toBe(icon());
		expect(icon()).toHaveClass('desktopicon-root', 'custom', 'retro-ui');
		expect(icon()).toHaveAttribute('type', 'button');
	});
});
