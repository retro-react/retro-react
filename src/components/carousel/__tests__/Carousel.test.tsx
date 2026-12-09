import { act, fireEvent, render, screen } from '@testing-library/react';
import { Carousel } from '../Carousel';

const slides = [
	<button key="a">Slide A action</button>,
	<button key="b">Slide B action</button>,
	<button key="c">Slide C action</button>,
];

describe('Carousel', () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it('exposes carousel and slide semantics', () => {
		render(<Carousel>{slides}</Carousel>);
		expect(screen.getByRole('region')).toHaveAttribute(
			'aria-roledescription',
			'carousel',
		);
		expect(screen.getByRole('group', { name: '1 of 3' })).toHaveAttribute(
			'aria-roledescription',
			'slide',
		);
		expect(screen.getByLabelText('Go to slide 1')).toHaveAttribute(
			'aria-current',
			'true',
		);
		expect(screen.getByLabelText('Go to slide 2')).not.toHaveAttribute(
			'aria-current',
		);
	});

	it('gives every control type="button"', () => {
		render(<Carousel>{slides}</Carousel>);
		[
			'Previous slide',
			'Next slide',
			'Go to slide 1',
			'Go to slide 2',
			'Go to slide 3',
		].forEach((label) => {
			expect(screen.getByLabelText(label)).toHaveAttribute('type', 'button');
		});
	});

	it('hides inactive slides so their content cannot be focused', () => {
		render(<Carousel>{slides}</Carousel>);
		expect(screen.getByText('Slide A action')).toBeVisible();
		expect(screen.getByText('Slide B action')).not.toBeVisible();

		fireEvent.click(screen.getByLabelText('Next slide'));
		expect(screen.getByText('Slide A action')).not.toBeVisible();
		expect(screen.getByText('Slide B action')).toBeVisible();
	});

	it('clamps the active slide when slides are removed', () => {
		const { rerender } = render(<Carousel>{slides}</Carousel>);
		fireEvent.click(screen.getByLabelText('Go to slide 3'));
		expect(screen.getByText('Slide C action')).toBeVisible();

		rerender(<Carousel>{slides.slice(0, 2)}</Carousel>);
		expect(screen.getByText('Slide B action')).toBeVisible();
		expect(screen.getByLabelText('Go to slide 2')).toHaveAttribute(
			'aria-current',
			'true',
		);
	});

	it('pauses autoplay while focus is inside', () => {
		vi.useFakeTimers();
		const onChange = vi.fn();
		render(
			<Carousel interval={1000} onChange={onChange}>
				{slides}
			</Carousel>,
		);
		act(() => screen.getByLabelText('Next slide').focus());
		act(() => {
			vi.advanceTimersByTime(3000);
		});
		expect(onChange).not.toHaveBeenCalled();

		act(() => screen.getByLabelText('Next slide').blur());
		act(() => {
			vi.advanceTimersByTime(1000);
		});
		expect(onChange).toHaveBeenCalledWith(1);
	});

	it('still pauses on hover when the consumer passes onMouseEnter', () => {
		vi.useFakeTimers();
		const onChange = vi.fn();
		const onMouseEnter = vi.fn();
		render(
			<Carousel interval={1000} onChange={onChange} onMouseEnter={onMouseEnter}>
				{slides}
			</Carousel>,
		);
		fireEvent.mouseEnter(screen.getByRole('region'));
		act(() => {
			vi.advanceTimersByTime(3000);
		});
		expect(onMouseEnter).toHaveBeenCalledTimes(1);
		expect(onChange).not.toHaveBeenCalled();
	});

	it('moves with the arrow buttons and wraps at both ends', () => {
		const onChange = vi.fn();
		render(<Carousel onChange={onChange}>{slides}</Carousel>);
		fireEvent.click(screen.getByLabelText('Previous slide'));
		expect(onChange).toHaveBeenLastCalledWith(2);
		expect(screen.getByLabelText('Go to slide 3')).toHaveAttribute(
			'aria-current',
			'true',
		);
		fireEvent.click(screen.getByLabelText('Next slide'));
		expect(onChange).toHaveBeenLastCalledWith(0);
	});

	it('jumps to a slide from its dot', () => {
		render(<Carousel>{slides}</Carousel>);
		fireEvent.click(screen.getByLabelText('Go to slide 2'));
		expect(screen.getByRole('group', { name: '2 of 3' })).toHaveAttribute(
			'aria-hidden',
			'false',
		);
		expect(screen.getByLabelText('Go to slide 2')).not.toHaveAttribute(
			'isactive',
		);
	});

	it('stays on activeIndex when controlled and only reports changes', () => {
		const onChange = vi.fn();
		render(
			<Carousel activeIndex={1} onChange={onChange}>
				{slides}
			</Carousel>,
		);
		fireEvent.click(screen.getByLabelText('Next slide'));
		expect(onChange).toHaveBeenCalledWith(2);
		expect(screen.getByLabelText('Go to slide 2')).toHaveAttribute(
			'aria-current',
			'true',
		);
	});

	it('advances on its own after the interval', () => {
		vi.useFakeTimers();
		render(<Carousel interval={1000}>{slides}</Carousel>);
		act(() => {
			vi.advanceTimersByTime(1000);
		});
		expect(screen.getByLabelText('Go to slide 2')).toHaveAttribute(
			'aria-current',
			'true',
		);
	});

	it('hides the arrows with hideArrows and for a single slide', () => {
		const { rerender } = render(<Carousel hideArrows>{slides}</Carousel>);
		expect(screen.queryByLabelText('Next slide')).not.toBeInTheDocument();
		rerender(<Carousel>{slides.slice(0, 1)}</Carousel>);
		expect(screen.queryByLabelText('Next slide')).not.toBeInTheDocument();
	});
});
