import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef, StrictMode } from 'react';
import { MouseTrail } from '../MouseTrail';

const mockReducedMotion = (matches: boolean) => {
	window.matchMedia = vi.fn().mockReturnValue({
		matches,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	});
};

const moveMouse = () => {
	vi.useFakeTimers();
	fireEvent.mouseMove(window, { clientX: 10, clientY: 10 });
	act(() => {
		vi.advanceTimersByTime(200);
	});
};

describe('MouseTrail', () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it('merges consumer style with the positioning style', () => {
		mockReducedMotion(false);
		render(<MouseTrail data-testid="trail" style={{ zIndex: 5 }} />);
		const root = screen.getByTestId('trail');
		expect(root.style.zIndex).toBe('5');
		expect(root.style.position).toBe('absolute');
		expect(root.style.pointerEvents).toBe('none');
	});

	it('draws particles when the mouse moves', () => {
		mockReducedMotion(false);
		render(<MouseTrail data-testid="trail" />);
		moveMouse();
		expect(screen.getByTestId('trail')).not.toBeEmptyDOMElement();
	});

	it('draws nothing when the user prefers reduced motion', () => {
		mockReducedMotion(true);
		render(<MouseTrail data-testid="trail" />);
		moveMouse();
		expect(screen.getByTestId('trail')).toBeEmptyDOMElement();
	});

	it('is hidden from assistive tech', () => {
		mockReducedMotion(false);
		render(<MouseTrail data-testid="trail" />);
		expect(screen.getByTestId('trail')).toHaveAttribute('aria-hidden', 'true');
	});

	it('stops listening and clears its timers on unmount', () => {
		mockReducedMotion(false);
		const removeSpy = vi.spyOn(window, 'removeEventListener');
		const { unmount } = render(<MouseTrail data-testid="trail" />);
		moveMouse();
		expect(vi.getTimerCount()).toBeGreaterThan(0);
		unmount();
		expect(removeSpy).toHaveBeenCalledWith('mousemove', expect.any(Function));
		expect(vi.getTimerCount()).toBe(0);
		removeSpy.mockRestore();
	});

	it('stops the loop once the mouse is idle and the particles are gone', () => {
		mockReducedMotion(false);
		render(<MouseTrail data-testid="trail" />);
		moveMouse();
		act(() => {
			vi.advanceTimersByTime(10000);
		});
		expect(vi.getTimerCount()).toBe(0);
	});

	it('listens once under StrictMode', () => {
		mockReducedMotion(false);
		const addSpy = vi.spyOn(window, 'addEventListener');
		const removeSpy = vi.spyOn(window, 'removeEventListener');
		render(
			<StrictMode>
				<MouseTrail />
			</StrictMode>,
		);
		const added = addSpy.mock.calls.filter(([type]) => type === 'mousemove');
		const removed = removeSpy.mock.calls.filter(
			([type]) => type === 'mousemove',
		);
		expect(added.length - removed.length).toBe(1);
		addSpy.mockRestore();
		removeSpy.mockRestore();
	});

	it('forwards the ref and keeps the root classes', () => {
		mockReducedMotion(false);
		const ref = createRef<HTMLDivElement>();
		render(<MouseTrail ref={ref} className="mine" />);
		expect(ref.current).toHaveClass('mouse-trail-root', 'retro-ui', 'mine');
	});
});
