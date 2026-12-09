/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import {
	ColorGradients,
	getColorGradientOptions,
} from '../../utils/getColorGradients';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';
import { TrailingStar } from './trails';

export interface MouseTrailProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The base size of each particle in pixels. Particles vary between half
	 * and one and a half times this size.
	 *
	 * @default 5
	 */
	particleSize?: number;
	/**
	 * The named palette the particle colors are picked from.
	 *
	 * @default 'rainbow'
	 */
	particleColor?: ColorGradients;
	/**
	 * The offset of the particles from the mouse cursor.
	 * For example, if you want the particles to be at the bottom of the standard cursor, set offsetY to 15 and offsetX to 5.
	 *
	 * @default { x: 0, y: 0 }
	 */
	offset?: { x: number; y: number };
	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

interface Star {
	x: number;
	y: number;
	size: number;
	color: string;
	visible: boolean;
}

/**
 * A component that renders a trail of particles that follow the mouse cursor around the screen when the mouse is moved.
 * Will render only inside of a container where the component is placed. For entire screen coverage, place inside of a root container.
 *
 * `IMPORTANT:` Make sure to set the parent container to `position: relative`.
 *
 * The trail is decorative: it ignores pointer events, is hidden from assistive
 * technology and draws nothing with `prefers-reduced-motion`.
 */
export const MouseTrail = forwardRef<HTMLDivElement, MouseTrailProps>(
	(
		{
			id,
			className,
			particleSize = 5,
			particleColor = 'rainbow',
			offset = { x: 0, y: 0 },
			style,
			sx,
			...rest
		},
		ref,
	) => {
		const offsetY = offset.y;
		const offsetX = offset.x;
		const containerRef = useRef<HTMLDivElement | null>(null);
		const [stars, setStars] = useState<Star[]>([]);
		// Source of truth for the animation loop, so timers are never scheduled
		// from inside a state updater.
		const starsRef = useRef<Star[]>([]);
		const prefersReducedMotion = usePrefersReducedMotion();
		const position = useRef({ x: 0, y: 0 });
		const visibleTime = 1500;
		const particleCount = 50;
		const createRefreshRate = 50;
		const updateRefreshRate = 20;
		const idleTimeout = 2000;

		const setRefs = (element: HTMLDivElement | null) => {
			containerRef.current = element;
			if (typeof ref === 'function') {
				ref(element);
			} else if (ref) {
				ref.current = element;
			}
		};

		const getStarIndex = (stars: Star[]): number => {
			for (let i = 0; i < stars.length; i++) {
				if (!stars[i].visible) return i;
			}
			return -1;
		};

		useEffect(() => {
			if (prefersReducedMotion) return;

			const hideTimeouts = new Set<ReturnType<typeof setTimeout>>();
			let lastMoveTime = 0;
			let lastCreate = 0;
			let lastUpdate = 0;
			let rafId: number | null = null;

			const commit = (next: Star[]) => {
				starsRef.current = next;
				setStars(next);
			};

			const handleMouseMove = (event: MouseEvent) => {
				const containerRect = containerRef.current?.getBoundingClientRect();
				if (containerRect) {
					position.current = {
						x: event.clientX - containerRect.left,
						y: event.clientY - containerRect.top,
					};
				}
				lastMoveTime = Date.now();
				if (rafId === null) {
					rafId = requestAnimationFrame(tick);
				}
			};

			const hideStar = (index: number) => {
				const randomTime = Math.floor(Math.random() * visibleTime) + 1000;
				const timeoutId = setTimeout(() => {
					hideTimeouts.delete(timeoutId);
					commit(
						starsRef.current.map((star, i) =>
							i === index ? { ...star, visible: false } : star,
						),
					);
				}, randomTime);
				hideTimeouts.add(timeoutId);
			};

			const createStar = () => {
				const colors = getColorGradientOptions(particleColor);
				const randomColor = colors[Math.floor(Math.random() * colors.length)];
				const size =
					Math.floor(Math.random() * particleSize) + particleSize / 2;

				const freeIndex = getStarIndex(starsRef.current);
				const index = freeIndex !== -1 ? freeIndex : starsRef.current.length;
				if (index >= particleCount) return;

				const next = starsRef.current.slice();
				next[index] = {
					x: position.current.x - size / 2 + offsetX,
					y: position.current.y - size / 2 + offsetY,
					size,
					color: randomColor,
					visible: true,
				};
				commit(next);
				hideStar(index);
			};

			const updateStars = () => {
				const shouldResize = Math.random() > 0.5;
				commit(
					starsRef.current.map((star) => ({
						...star,
						y: star.y + 1 + Math.random() * 3,
						x: star.x + (Math.random() - 0.5) * 2,
						size: shouldResize ? Math.max(0, star.size - 0.1) : star.size,
					})),
				);
			};

			const tick = () => {
				const now = Date.now();
				const recentlyMoved = now - lastMoveTime < idleTimeout;

				if (recentlyMoved && now - lastCreate >= createRefreshRate) {
					lastCreate = now;
					createStar();
				}
				if (now - lastUpdate >= updateRefreshRate) {
					lastUpdate = now;
					updateStars();
				}

				if (recentlyMoved || starsRef.current.some((star) => star.visible)) {
					rafId = requestAnimationFrame(tick);
				} else {
					rafId = null;
				}
			};

			window.addEventListener('mousemove', handleMouseMove);

			return () => {
				window.removeEventListener('mousemove', handleMouseMove);
				if (rafId !== null) {
					cancelAnimationFrame(rafId);
				}
				hideTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
				hideTimeouts.clear();
				// Their hide timers are gone, so drop the stars with them.
				starsRef.current = [];
				setStars([]);
			};
		}, [particleColor, particleSize, offsetX, offsetY, prefersReducedMotion]);

		return (
			<div
				id={id}
				sx={sx}
				className={classNames('mouse-trail-root', className, commonClassNames)}
				ref={setRefs}
				aria-hidden="true"
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: '100%',
					height: '100%',
					overflow: 'hidden',
					pointerEvents: 'none',
					zIndex: 9999,
					...style,
				}}
				{...rest}
			>
				{(prefersReducedMotion ? [] : stars).map((star, index) => (
					<TrailingStar
						key={`retro-mouse-trail-star-${index}`}
						$top={star.y}
						$left={star.x}
						$width={star.size}
						$height={star.size}
						$color={star.color}
						$visible={star.visible}
					/>
				))}
			</div>
		);
	},
);

MouseTrail.displayName = 'MouseTrail';
