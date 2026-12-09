import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Window } from '../Window';

// jsdom has no PointerEvent, so the coordinates are attached by hand.
const pointer = (
	type: 'pointerDown' | 'pointerMove' | 'pointerUp',
	element: Element,
	clientX: number,
	clientY: number,
) => {
	const event = createEvent[type](element);
	Object.defineProperties(event, {
		clientX: { value: clientX },
		clientY: { value: clientY },
		pointerId: { value: 1 },
	});
	fireEvent(element, event);
};

const titleBar = () =>
	// eslint-disable-next-line testing-library/no-node-access
	screen.getByText('Notes').parentElement as HTMLElement;

describe('Window', () => {
	beforeEach(() => {
		HTMLElement.prototype.setPointerCapture = vi.fn();
	});

	it('keeps its position and size when the consumer passes other styles', () => {
		render(
			<Window
				title="Notes"
				defaultPosition={{ x: 12, y: 34 }}
				defaultSize={{ width: 300, height: 200 }}
				style={{ opacity: 0.5 }}
			/>,
		);
		expect(screen.getByRole('region')).toHaveStyle({
			left: '12px',
			top: '34px',
			width: '300px',
			height: '200px',
			opacity: 0.5,
		});
	});

	it('keeps activating and closing when the consumer passes handlers', async () => {
		const onMouseDown = vi.fn();
		const onKeyDown = vi.fn();
		const onActivate = vi.fn();
		const onClose = vi.fn();
		render(
			<Window
				title="Notes"
				defaultActive={false}
				onActivate={onActivate}
				onClose={onClose}
				onMouseDown={onMouseDown}
				onKeyDown={onKeyDown}
			>
				<button>Inside</button>
			</Window>,
		);
		await userEvent.click(screen.getByRole('button', { name: 'Inside' }));
		expect(onMouseDown).toHaveBeenCalled();
		expect(onActivate).toHaveBeenCalledTimes(1);
		await userEvent.keyboard('{Escape}');
		expect(onKeyDown).toHaveBeenCalled();
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('closes on Escape after the title bar was pressed', async () => {
		const onClose = vi.fn();
		render(<Window title="Notes" onClose={onClose} />);
		pointer('pointerDown', titleBar(), 50, 50);
		pointer('pointerUp', titleBar(), 50, 50);
		expect(screen.getByRole('region')).toHaveFocus();
		await userEvent.keyboard('{Escape}');
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('reports the clamped position from onDragEnd', () => {
		const onDragEnd = vi.fn();
		const onPositionChange = vi.fn();
		render(
			<Window
				title="Notes"
				defaultPosition={{ x: 40, y: 40 }}
				onDragEnd={onDragEnd}
				onPositionChange={onPositionChange}
			/>,
		);
		pointer('pointerDown', titleBar(), 50, 50);
		pointer('pointerMove', titleBar(), -500, -500);
		pointer('pointerUp', titleBar(), -500, -500);
		expect(onPositionChange).toHaveBeenLastCalledWith({ x: 0, y: 0 });
		expect(onDragEnd).toHaveBeenCalledWith({ x: 0, y: 0 });
	});

	it('warns once about a controlled size without onSizeChange', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
		const size = { width: 200, height: 100 };
		const { rerender } = render(<Window title="Notes" size={size} />);
		rerender(<Window title="Notes" size={size} />);
		rerender(<Window title="Notes" size={size} />);
		expect(warn).toHaveBeenCalledTimes(1);
		warn.mockRestore();
	});
});

describe('Window consumer overrides', () => {
	it('lets a consumer style override the position', () => {
		render(
			<Window title="Notes" style={{ left: 200 }}>
				body
			</Window>,
		);
		expect(screen.getByRole('region')).toHaveStyle({ left: '200px' });
	});

	it('does not close on Escape when the consumer prevents it', async () => {
		const onClose = vi.fn();
		render(
			<Window
				title="Notes"
				onClose={onClose}
				onKeyDown={(event) => event.preventDefault()}
			>
				<button>inside</button>
			</Window>,
		);
		screen.getByText('inside').focus();
		await userEvent.keyboard('{Escape}');
		expect(onClose).not.toHaveBeenCalled();
	});
});
