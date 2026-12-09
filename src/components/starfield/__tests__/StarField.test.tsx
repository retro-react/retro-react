import { render, screen } from '@testing-library/react';
import { createRef, StrictMode } from 'react';
import { StarField } from '../StarField';

const mockReducedMotion = (matches: boolean) => {
	window.matchMedia = vi.fn().mockImplementation((query: string) => ({
		matches,
		media: query,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	}));
};

describe('StarField', () => {
	const fillRect = vi.fn();
	let rafSpy: ReturnType<typeof vi.spyOn>;

	beforeEach(() => {
		fillRect.mockClear();
		vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
			fillRect,
			fillStyle: '',
		} as never);
		window.ResizeObserver = class {
			observe = vi.fn();
			unobserve = vi.fn();
			disconnect = vi.fn();
		};
		rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(1);
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('animates by default', () => {
		mockReducedMotion(false);
		render(<StarField numStars={3} />);
		expect(rafSpy).toHaveBeenCalled();
	});

	it('draws a still frame when the user prefers reduced motion', () => {
		mockReducedMotion(true);
		render(<StarField numStars={3} />);
		expect(rafSpy).not.toHaveBeenCalled();
		// One background fill plus one rect per star.
		expect(fillRect).toHaveBeenCalledTimes(4);
	});

	it('stops the loop and the resize observer on unmount', () => {
		mockReducedMotion(false);
		const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');
		const disconnect = vi.fn();
		window.ResizeObserver = class {
			observe = vi.fn();
			unobserve = vi.fn();
			disconnect = disconnect;
		};
		const { unmount } = render(<StarField numStars={3} />);
		unmount();
		expect(cancelSpy).toHaveBeenCalledWith(1);
		expect(disconnect).toHaveBeenCalledTimes(1);
	});

	it('keeps a single loop under StrictMode', () => {
		mockReducedMotion(false);
		const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');
		render(
			<StrictMode>
				<StarField numStars={3} />
			</StrictMode>,
		);
		// Two effect runs, one cleanup: one loop is left.
		expect(rafSpy).toHaveBeenCalledTimes(2);
		expect(cancelSpy).toHaveBeenCalledTimes(1);
	});

	it('restarts the loop when a prop changes', () => {
		mockReducedMotion(false);
		const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');
		const { rerender } = render(<StarField numStars={3} />);
		rerender(<StarField numStars={5} />);
		expect(cancelSpy).toHaveBeenCalledTimes(1);
		expect(rafSpy).toHaveBeenCalledTimes(2);
	});

	it('renders where ResizeObserver does not exist', () => {
		mockReducedMotion(false);
		// @ts-expect-error simulate an environment without ResizeObserver
		delete window.ResizeObserver;
		const { unmount } = render(<StarField numStars={3} />);
		expect(rafSpy).toHaveBeenCalled();
		expect(() => unmount()).not.toThrow();
	});

	it('is hidden from assistive tech unless it is labelled', () => {
		mockReducedMotion(true);
		render(
			<>
				<StarField data-testid="plain" />
				<StarField data-testid="named" role="img" aria-label="Night sky" />
			</>,
		);
		expect(screen.getByTestId('plain')).toHaveAttribute('aria-hidden', 'true');
		expect(screen.getByTestId('named')).not.toHaveAttribute('aria-hidden');
		expect(screen.getByRole('img', { name: 'Night sky' })).toBeInTheDocument();
	});

	it('forwards the ref and lets the consumer style win', () => {
		mockReducedMotion(true);
		const ref = createRef<HTMLCanvasElement>();
		render(<StarField ref={ref} className="mine" style={{ height: 50 }} />);
		expect(ref.current).toHaveClass('starfield-root', 'retro-ui', 'mine');
		expect(ref.current?.style.height).toBe('50px');
		expect(ref.current?.style.width).toBe('100%');
	});
});
