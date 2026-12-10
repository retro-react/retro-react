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

describe('Window caption buttons', () => {
	it('shows only Close by default', () => {
		render(<Window title="Notes" />);
		expect(screen.getAllByRole('button')).toHaveLength(1);
		expect(
			screen.getByRole('button', { name: 'Close window' }),
		).toBeInTheDocument();
	});

	it('shows Minimize when asked by handler or flag, and hides it with the flag', () => {
		const onMinimize = vi.fn();
		const { rerender } = render(
			<Window title="Notes" onMinimize={onMinimize} />,
		);
		fireEvent.click(screen.getByRole('button', { name: 'Minimize window' }));
		expect(onMinimize).toHaveBeenCalledTimes(1);

		rerender(
			<Window title="Notes" onMinimize={onMinimize} minimizable={false} />,
		);
		expect(
			screen.queryByRole('button', { name: 'Minimize window' }),
		).not.toBeInTheDocument();

		rerender(<Window title="Notes" minimizable />);
		expect(
			screen.getByRole('button', { name: 'Minimize window' }),
		).toBeInTheDocument();
	});

	it('shows Maximize when maximized state is wired or the flag is set', () => {
		const { rerender } = render(
			<Window title="Notes" onMaximizedChange={() => undefined} />,
		);
		expect(
			screen.getByRole('button', { name: 'Maximize window' }),
		).toBeInTheDocument();
		rerender(<Window title="Notes" maximizable />);
		expect(
			screen.getByRole('button', { name: 'Maximize window' }),
		).toBeInTheDocument();
		rerender(
			<Window
				title="Notes"
				onMaximizedChange={() => undefined}
				maximizable={false}
			/>,
		);
		expect(
			screen.queryByRole('button', { name: 'Maximize window' }),
		).not.toBeInTheDocument();
	});

	it('takes translated button labels', () => {
		render(
			<Window
				title="Notes"
				minimizable
				maximizable
				captionLabels={{ minimize: 'Réduire', close: 'Fermer' }}
			/>,
		);
		expect(screen.getByRole('button', { name: 'Réduire' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument();
		expect(
			screen.getByRole('button', { name: 'Maximize window' }),
		).toBeInTheDocument();
	});

	it('maximizes to fill the viewport and restores the old geometry', () => {
		const onMaximizedChange = vi.fn();
		render(
			<Window
				title="Notes"
				resizable
				defaultPosition={{ x: 12, y: 34 }}
				defaultSize={{ width: 300, height: 200 }}
				onMaximizedChange={onMaximizedChange}
			/>,
		);
		const region = screen.getByRole('region');
		fireEvent.click(screen.getByRole('button', { name: 'Maximize window' }));
		expect(onMaximizedChange).toHaveBeenLastCalledWith(true);
		expect(region).toHaveStyle({
			position: 'fixed',
			left: '0px',
			top: '0px',
			width: '100%',
			height: '100%',
		});
		// No resizing or dragging while maximized.
		// eslint-disable-next-line testing-library/no-node-access
		expect(region.querySelector('.window-resize-handle')).toBeNull();
		pointer('pointerDown', titleBar(), 50, 50);
		pointer('pointerMove', titleBar(), 150, 150);
		pointer('pointerUp', titleBar(), 150, 150);
		expect(region).toHaveStyle({ left: '0px', top: '0px' });

		fireEvent.click(screen.getByRole('button', { name: 'Restore window' }));
		expect(onMaximizedChange).toHaveBeenLastCalledWith(false);
		expect(region).toHaveStyle({
			left: '12px',
			top: '34px',
			width: '300px',
			height: '200px',
		});
	});

	it('fills its positioned ancestor when bounds is parent', () => {
		render(
			<Window title="Notes" bounds="parent" defaultMaximized maximizable />,
		);
		expect(screen.getByRole('region')).toHaveStyle({
			position: 'absolute',
			width: '100%',
		});
	});

	it('follows the controlled maximized prop', () => {
		const onMaximizedChange = vi.fn();
		render(
			<Window
				title="Notes"
				maximized={false}
				onMaximizedChange={onMaximizedChange}
				defaultPosition={{ x: 12, y: 34 }}
			/>,
		);
		fireEvent.click(screen.getByRole('button', { name: 'Maximize window' }));
		expect(onMaximizedChange).toHaveBeenCalledWith(true);
		expect(screen.getByRole('region')).toHaveStyle({ left: '12px' });
	});

	it('toggles maximized on a title bar double click', async () => {
		render(
			<Window title="Notes" maximizable defaultPosition={{ x: 12, y: 34 }} />,
		);
		await userEvent.dblClick(screen.getByText('Notes'));
		expect(
			screen.getByRole('button', { name: 'Restore window' }),
		).toBeInTheDocument();
		await userEvent.dblClick(screen.getByText('Notes'));
		expect(
			screen.getByRole('button', { name: 'Maximize window' }),
		).toBeInTheDocument();
	});

	it('maximizes only the window whose title bar was double clicked', async () => {
		const outer = vi.fn();
		const inner = vi.fn();
		render(
			<Window title="Outer" maximizable onMaximizedChange={outer}>
				<Window title="Inner" maximizable onMaximizedChange={inner} />
			</Window>,
		);
		await userEvent.dblClick(screen.getByText('Inner'));
		expect(inner).toHaveBeenCalledWith(true);
		expect(outer).not.toHaveBeenCalled();
	});

	it('ignores a title bar double click when it cannot maximize or the consumer prevents it', async () => {
		const onMaximizedChange = vi.fn();
		const { rerender } = render(<Window title="Notes" />);
		await userEvent.dblClick(screen.getByText('Notes'));
		expect(screen.getByRole('region')).not.toHaveAttribute('data-maximized');

		rerender(
			<Window
				title="Notes"
				onMaximizedChange={onMaximizedChange}
				onDoubleClick={(event) => event.preventDefault()}
			/>,
		);
		await userEvent.dblClick(screen.getByText('Notes'));
		expect(onMaximizedChange).not.toHaveBeenCalled();
	});

	it('keeps Escape for the content when closeOnEscape is false', async () => {
		const onClose = vi.fn();
		render(
			<Window title="Notes" onClose={onClose} closeOnEscape={false}>
				<button>inside</button>
			</Window>,
		);
		screen.getByText('inside').focus();
		await userEvent.keyboard('{Escape}');
		expect(onClose).not.toHaveBeenCalled();
		await userEvent.click(screen.getByRole('button', { name: 'Close window' }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});
});
