import { act, render, screen } from '@testing-library/react';
import { createRef, StrictMode } from 'react';
import { TypewriterText } from '../TypewriterText';

const mockReducedMotion = (matches: boolean) => {
	window.matchMedia = vi.fn().mockImplementation((query: string) => ({
		matches,
		media: query,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	}));
};

const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

describe('TypewriterText', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('blinks the cursor once per interval', () => {
		mockReducedMotion(false);
		render(<TypewriterText text="Hi" cursor="_" />);
		const cursor = screen.getByText('_');
		expect(cursor).toHaveStyle({ opacity: 1 });
		advance(530);
		expect(cursor).toHaveStyle({ opacity: 0 });
		advance(530);
		expect(cursor).toHaveStyle({ opacity: 1 });
	});

	it('leaves no timers behind after unmount', () => {
		mockReducedMotion(false);
		const { unmount } = render(<TypewriterText text="Hi" />);
		advance(600);
		unmount();
		expect(vi.getTimerCount()).toBe(0);
	});

	it('shows the full text and a steady cursor under reduced motion', () => {
		mockReducedMotion(true);
		render(<TypewriterText text="Hello" cursor="_" />);
		expect(screen.getByText('Hello')).toBeInTheDocument();
		advance(530);
		expect(screen.getByText('_')).toHaveStyle({ opacity: 1 });
		advance(530);
		expect(screen.getByText('_')).toHaveStyle({ opacity: 1 });
	});

	it('types the text one character at a time', () => {
		mockReducedMotion(false);
		render(
			<TypewriterText
				text="Hi"
				typingSpeed={100}
				showCursor={false}
				data-testid="typed"
			/>,
		);
		const root = screen.getByTestId('typed');
		expect(root).toHaveTextContent(/^$/);
		advance(200);
		expect(root).toHaveTextContent(/^H$/);
		advance(100);
		expect(root).toHaveTextContent(/^Hi$/);
		// Done typing and not repeating: nothing left to run.
		expect(vi.getTimerCount()).toBe(0);
	});

	it('erases and types again when repeat is set', () => {
		mockReducedMotion(false);
		render(
			<TypewriterText
				text="Hi"
				repeat
				typingSpeed={100}
				erasingSpeed={50}
				pauseDuration={500}
				restartPause={300}
				showCursor={false}
				data-testid="typed"
			/>,
		);
		const root = screen.getByTestId('typed');
		advance(300);
		expect(root).toHaveTextContent(/^Hi$/);
		// 500ms pause, then three erase steps of 50ms.
		advance(500 + 150);
		expect(root).toHaveTextContent(/^$/);
		// 300ms restart pause, then typed again.
		advance(300 + 200);
		expect(root).toHaveTextContent(/^Hi$/);
	});

	it('starts over when the text changes', () => {
		mockReducedMotion(false);
		const { rerender } = render(
			<TypewriterText text="Hi" showCursor={false} data-testid="typed" />,
		);
		advance(300);
		expect(screen.getByTestId('typed')).toHaveTextContent(/^Hi$/);

		rerender(
			<TypewriterText text="Yo" showCursor={false} data-testid="typed" />,
		);
		expect(screen.getByTestId('typed')).toHaveTextContent(/^$/);
		advance(300);
		expect(screen.getByTestId('typed')).toHaveTextContent(/^Yo$/);
	});

	it('runs a single typing loop under StrictMode', () => {
		mockReducedMotion(false);
		render(
			<StrictMode>
				<TypewriterText text="Hello" showCursor={false} data-testid="typed" />
			</StrictMode>,
		);
		// The effect runs twice. Only one timer chain may survive.
		expect(vi.getTimerCount()).toBe(1);
		advance(300);
		expect(screen.getByTestId('typed')).toHaveTextContent(/^He$/);
	});

	it('hides the cursor from assistive tech', () => {
		mockReducedMotion(true);
		render(<TypewriterText text="Hello" cursor="_" />);
		expect(screen.getByText('_')).toHaveAttribute('aria-hidden', 'true');
	});

	it('renders no cursor when showCursor is false', () => {
		mockReducedMotion(true);
		render(<TypewriterText text="Hello" cursor="_" showCursor={false} />);
		expect(screen.queryByText('_')).not.toBeInTheDocument();
	});

	it('keeps the root classes and forwards the ref', () => {
		mockReducedMotion(true);
		const ref = createRef<HTMLDivElement>();
		render(<TypewriterText ref={ref} className="mine" text="Hello" />);
		expect(ref.current).toHaveClass(
			'typewriter-text-root',
			'text-root',
			'retro-ui',
			'mine',
		);
	});
});
