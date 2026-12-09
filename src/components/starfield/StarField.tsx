/** @jsxImportSource theme-ui */
import {
	CSSProperties,
	forwardRef,
	HTMLAttributes,
	useEffect,
	useImperativeHandle,
	useRef,
} from 'react';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';

export interface StarFieldProps extends HTMLAttributes<HTMLCanvasElement> {
	/**
	 * The number of stars to render. Changing this or any other prop
	 * regenerates the stars.
	 *
	 * @default 100
	 */
	numStars?: number;
	/**
	 * The speed of the stars in pixels per frame. Each star moves at between
	 * 0.5 and 1.5 times this value.
	 *
	 * @default 1
	 */
	speed?: number;
	/**
	 * The width and height of each star in pixels.
	 *
	 * @default 2
	 */
	size?: number;
	/**
	 * The color of the stars.
	 *
	 * @default 'white'
	 */
	starColor?: CSSProperties['color'];
	/**
	 * Inline style for the canvas, merged over the default `width: 100%` and
	 * `height: 100%`. Used instead of the `sx` prop.
	 *
	 * @default undefined
	 */
	style?: CSSProperties;
}

/**
 * A starfield component used similarly to the `<Background />` component. It renders a `canvas` element that animates a starfield. It is recommended to wrap this component in a `<Container />` component.
 * Since this component uses a canvas element, it is recommended to use this component sparingly.
 * The canvas is decorative and hidden from assistive technology unless you pass
 * `aria-label`, `aria-labelledby` or `role`. With
 * `prefers-reduced-motion` the stars are drawn once and do not move.
 *
 * @example
 * ```tsx
 * <Container sx={{ width: '100%', height: '500px', position: 'relative' }}>
 * 	<StarField />
 * </Container>
 * ```
 */
export const StarField = forwardRef<HTMLCanvasElement, StarFieldProps>(
	(
		{
			id,
			className,
			numStars = 100,
			speed = 1,
			size = 2,
			starColor = 'white',
			style,
			...rest
		},
		ref,
	) => {
		const canvasRef = useRef<HTMLCanvasElement>(null);
		// Decorative unless the consumer gives the canvas a name or a role.
		const isLabelled = Boolean(
			rest['aria-label'] || rest['aria-labelledby'] || rest.role,
		);

		const prefersReducedMotion = usePrefersReducedMotion();

		useImperativeHandle(ref, () => canvasRef.current as HTMLCanvasElement);

		useEffect(() => {
			const canvas = canvasRef.current;
			if (!canvas) return;
			const ctx = canvas.getContext('2d');
			if (!ctx) return;

			let stars: { x: number; y: number; velocity: number }[] = [];

			const generateStars = () => {
				canvas.width = canvas.clientWidth;
				canvas.height = canvas.clientHeight;
				stars = Array.from({ length: numStars }, () => ({
					x: Math.random() * canvas.width,
					y: Math.random() * canvas.height,
					velocity: (Math.random() + 0.5) * speed,
				}));
			};

			generateStars();

			let animationFrameId = 0;

			const draw = () => {
				ctx.fillStyle = 'black';
				ctx.fillRect(0, 0, canvas.width, canvas.height);

				ctx.fillStyle = starColor;
				stars.forEach((star) => {
					ctx.fillRect(star.x, star.y, size, size);
				});
			};

			const animate = () => {
				draw();

				stars.forEach((star) => {
					star.y += star.velocity;
					if (star.y > canvas.height) {
						star.y = 0;
						star.x = Math.random() * canvas.width;
					}
				});

				animationFrameId = requestAnimationFrame(animate);
			};

			// With reduced motion the stars are drawn once and stay still.
			if (prefersReducedMotion) draw();
			else animate();

			// Without ResizeObserver the canvas keeps the size it mounted with.
			const resizeObserver =
				typeof ResizeObserver === 'undefined'
					? null
					: new ResizeObserver(() => {
							generateStars();
							if (prefersReducedMotion) draw();
						});
			resizeObserver?.observe(canvas);

			return () => {
				cancelAnimationFrame(animationFrameId);
				resizeObserver?.disconnect();
			};
		}, [numStars, speed, size, starColor, prefersReducedMotion]);

		return (
			<canvas
				ref={canvasRef}
				id={id}
				aria-hidden={isLabelled ? undefined : true}
				className={classNames('starfield-root', className, commonClassNames)}
				style={{ width: '100%', height: '100%', ...style }}
				{...rest}
			/>
		);
	},
);

StarField.displayName = 'StarField';
