/** @jsxImportSource theme-ui */
import {
	CSSProperties,
	forwardRef,
	useEffect,
	useImperativeHandle,
	useRef,
} from 'react';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';

export interface PixelatedImageProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
	/**
	 * The image source. It is loaded with `crossOrigin="anonymous"`, so an
	 * image from another origin needs CORS headers or it will not be drawn.
	 */
	src: string;
	/**
	 * Text alternative for the image. Leave empty for decorative images.
	 *
	 * @default undefined
	 */
	alt?: string;
	/**
	 * The size of the pixelation blocks as a percentage of the image dimensions.
	 * A higher value results in a image with more pixels (higher resolution).
	 * Recommended range: 1 to 50.
	 *
	 * @default 20
	 */
	blockSize?: number;
	/**
	 * The width of the image. You have to explicitly set this value since it controls the canvas width.
	 *
	 * @default 600
	 */
	width?: number;
	/**
	 * The height of the image. You have to explicitly set this value since it controls the canvas height.
	 *
	 * @default 600
	 */
	height?: number;
	/**
	 * The style of the image. Used instead of the `sx` prop.
	 *
	 * @default undefined
	 */
	style?: CSSProperties;
}

/**
 * A component that pixelates an image. The image is drawn on a canvas element resulting in a pixelated image.
 * It is not a standard img element and does not support the same props.
 *
 * @example
 * <PixelatedImage src="https://picsum.photos/id/91/600/600" blockSize={5} width={600} height={600} />
 */
export const PixelatedImage = forwardRef<
	HTMLCanvasElement,
	PixelatedImageProps
>(
	(
		{
			id,
			className,
			src,
			alt,
			blockSize = 20,
			width = 600,
			height = 600,
			style,
			...rest
		},
		ref,
	) => {
		const canvasRef = useRef<HTMLCanvasElement>(null);
		useImperativeHandle(
			ref,
			() => canvasRef.current || document.createElement('canvas'),
		);

		useEffect(() => {
			const canvas = canvasRef.current;
			if (!canvas) return;

			const ctx = canvas.getContext('2d');
			if (!ctx) return;

			ctx.imageSmoothingEnabled = false;

			let cancelled = false;

			const clampedBlockSize = Math.max(1, blockSize);

			const img = new Image();
			img.crossOrigin = 'Anonymous';
			img.src = src;

			img.onload = () => {
				if (cancelled) return;

				const size = clampedBlockSize * 0.01;
				const w = canvas.width * size;
				const h = canvas.height * size;

				// Clear the previous image so it does not show through a
				// transparent one.
				ctx.clearRect(0, 0, canvas.width, canvas.height);
				ctx.drawImage(img, 0, 0, w, h);
				ctx.drawImage(canvas, 0, 0, w, h, 0, 0, canvas.width, canvas.height);
			};

			img.onerror = () => {
				if (cancelled) return;
				ctx.clearRect(0, 0, canvas.width, canvas.height);
			};

			return () => {
				cancelled = true;
				img.onload = null;
				img.onerror = null;
			};
		}, [src, blockSize, width, height]);

		return (
			<canvas
				ref={canvasRef}
				id={id}
				className={classNames(
					'pixelated-image-root',
					className,
					commonClassNames,
				)}
				width={width}
				height={height}
				style={style}
				role={alt ? 'img' : undefined}
				aria-label={alt || undefined}
				aria-hidden={alt === '' || undefined}
				{...rest}
			/>
		);
	},
);

PixelatedImage.displayName = 'PixelatedImage';
