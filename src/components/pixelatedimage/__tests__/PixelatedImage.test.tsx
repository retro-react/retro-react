import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { PixelatedImage } from '../PixelatedImage';

describe('PixelatedImage', () => {
	beforeEach(() => {
		vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
	});

	it('exposes the canvas as an image named by `alt`', () => {
		render(<PixelatedImage src="cat.png" alt="A cat" />);
		expect(screen.getByRole('img', { name: 'A cat' })).toHaveClass(
			'pixelated-image-root',
		);
	});

	it('hides a decorative image from assistive tech', () => {
		render(<PixelatedImage src="cat.png" alt="" data-testid="canvas" />);
		expect(screen.getByTestId('canvas')).toHaveAttribute('aria-hidden', 'true');
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});

	it('sizes the canvas and forwards the ref', () => {
		const ref = createRef<HTMLCanvasElement>();
		render(<PixelatedImage ref={ref} src="cat.png" width={64} height={32} />);
		expect(ref.current).toHaveAttribute('width', '64');
		expect(ref.current).toHaveAttribute('height', '32');
		expect(ref.current).toHaveClass('pixelated-image-root', 'retro-ui');
	});

	describe('drawing', () => {
		const images: FakeImage[] = [];
		class FakeImage {
			src = '';
			crossOrigin: string | null = null;
			onload: (() => void) | null = null;
			onerror: (() => void) | null = null;
			constructor() {
				images.push(this);
			}
		}
		const ctx = {
			imageSmoothingEnabled: true,
			clearRect: vi.fn(),
			drawImage: vi.fn(),
		};

		beforeEach(() => {
			images.length = 0;
			ctx.clearRect.mockClear();
			ctx.drawImage.mockClear();
			vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
				ctx as never,
			);
			vi.stubGlobal('Image', FakeImage);
		});

		it('draws the image small and scales it back up', () => {
			render(
				<PixelatedImage
					src="cat.png"
					width={200}
					height={100}
					blockSize={10}
				/>,
			);
			expect(images[0].src).toBe('cat.png');
			images[0].onload?.();
			expect(ctx.imageSmoothingEnabled).toBe(false);
			expect(ctx.drawImage).toHaveBeenNthCalledWith(1, images[0], 0, 0, 20, 10);
			expect(ctx.drawImage).toHaveBeenNthCalledWith(
				2,
				expect.any(HTMLCanvasElement),
				0,
				0,
				20,
				10,
				0,
				0,
				200,
				100,
			);
		});

		it('clears the previous image before drawing a new one', () => {
			const { rerender } = render(<PixelatedImage src="cat.png" />);
			images[0].onload?.();
			rerender(<PixelatedImage src="dog.png" />);
			ctx.clearRect.mockClear();
			ctx.drawImage.mockClear();
			images[1].onload?.();
			expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 600, 600);
			expect(ctx.clearRect.mock.invocationCallOrder[0]).toBeLessThan(
				ctx.drawImage.mock.invocationCallOrder[0],
			);
		});

		it('ignores an image that finishes loading after src changed', () => {
			const { rerender } = render(<PixelatedImage src="cat.png" />);
			const stale = images[0].onload;
			rerender(<PixelatedImage src="dog.png" />);
			// The cleanup detaches the handler, and a handler that was already
			// queued does nothing.
			expect(images[0].onload).toBeNull();
			stale?.();
			expect(ctx.drawImage).not.toHaveBeenCalled();
		});

		it('clears the canvas when the image fails to load', () => {
			render(<PixelatedImage src="missing.png" />);
			images[0].onerror?.();
			expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 600, 600);
			expect(ctx.drawImage).not.toHaveBeenCalled();
		});
	});
});
