/** @jsxImportSource theme-ui */
import {
	CSSProperties,
	forwardRef,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import { classNames } from '../../utils/classNames';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';
import { Text, TextProps } from '../text/index';

export interface TypewriterTextProps extends Omit<TextProps, 'children'> {
	/**
	 * The text to be displayed as typewriter text.
	 */
	text: string;
	/**
	 * The typing speed in milliseconds. Determines how quickly the text is typed.
	 *
	 * @default 100
	 */
	typingSpeed?: number;
	/**
	 * The erasing speed in milliseconds. Determines how quickly the text is erased when repeating.
	 *
	 * @default 50
	 */
	erasingSpeed?: number;
	/**
	 * Repeatedly type the text. When true, text will be typed, paused, erased, and repeated.
	 *
	 * @default false
	 */
	repeat?: boolean;
	/**
	 * Pause duration in milliseconds after typing is complete before erasing (when repeat is true).
	 *
	 * @default 2000
	 */
	pauseDuration?: number;
	/**
	 * Pause duration in milliseconds after erasing is complete before starting again (when repeat is true).
	 *
	 * @default 1000
	 */
	restartPause?: number;
	/**
	 * Show a blinking cursor at the end of the text.
	 *
	 * @default true
	 */
	showCursor?: boolean;
	/**
	 * The cursor character to display.
	 *
	 * @default '|'
	 */
	cursor?: string;
	/**
	 * The color of the text.
	 *
	 * @default '#000000'
	 */
	color?: CSSProperties['color'];
	/**
	 * Theme UI style object applied to the root element. Merged over the
	 * component's own font and white-space styles.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Types its text out one character at a time in a monospace font, with a
 * blinking terminal cursor. The typing speed is configurable, and `repeat`
 * erases the text and types it again. With `prefers-reduced-motion` the full
 * text is shown at once and the cursor does not blink.
 *
 * @example
 * // Basic typing effect
 * <TypewriterText text="Hello, World!" />
 *
 * // Repeating with custom timing
 * <TypewriterText
 *   text="Welcome to the retro terminal..."
 *   repeat
 *   typingSpeed={80}
 *   erasingSpeed={40}
 * />
 */
export const TypewriterText = forwardRef<HTMLDivElement, TypewriterTextProps>(
	(
		{
			id,
			className,
			text,
			typingSpeed = 100,
			erasingSpeed = 50,
			repeat = false,
			pauseDuration = 2000,
			restartPause = 1000,
			showCursor = true,
			cursor = '|',
			color = '#000000',
			sx,
			...rest
		},
		ref,
	) => {
		const reducedMotion = usePrefersReducedMotion();
		const [displayText, setDisplayText] = useState('');
		const [showCursorState, setShowCursorState] = useState(true);

		const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
		const currentIndexRef = useRef(0);
		const mountedRef = useRef(true);
		const isTypingRef = useRef(true);

		// Clean up timeouts
		const clearTimeouts = useCallback(() => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
				timeoutRef.current = null;
			}
		}, []);

		// Main animation logic
		const animate = useCallback(() => {
			if (!mountedRef.current) return;

			const currentIndex = currentIndexRef.current;

			if (isTypingRef.current) {
				// Typing phase
				if (currentIndex <= text.length) {
					setDisplayText(text.slice(0, currentIndex));
					currentIndexRef.current = currentIndex + 1;

					if (currentIndex < text.length) {
						timeoutRef.current = setTimeout(animate, typingSpeed);
					} else {
						// Typing complete
						if (repeat) {
							timeoutRef.current = setTimeout(() => {
								isTypingRef.current = false;
								animate();
							}, pauseDuration);
						}
					}
				}
			} else {
				// Erasing phase (only when repeat is true)
				if (currentIndex >= 0) {
					setDisplayText(text.slice(0, currentIndex));
					currentIndexRef.current = currentIndex - 1;

					if (currentIndex > 0) {
						timeoutRef.current = setTimeout(animate, erasingSpeed);
					} else {
						// Erasing complete, restart
						timeoutRef.current = setTimeout(() => {
							isTypingRef.current = true;
							currentIndexRef.current = 0;
							animate();
						}, restartPause);
					}
				}
			}
		}, [text, typingSpeed, erasingSpeed, pauseDuration, restartPause, repeat]);

		// Initialize animation
		useEffect(() => {
			mountedRef.current = true;
			currentIndexRef.current = 0;
			isTypingRef.current = true;

			if (reducedMotion) {
				// Honor the user's reduced-motion preference: show the final text
				// immediately and skip the typing animation entirely.
				setDisplayText(text);
				return () => {
					mountedRef.current = false;
				};
			}

			setDisplayText('');
			timeoutRef.current = setTimeout(animate, typingSpeed);

			return () => {
				mountedRef.current = false;
				clearTimeouts();
			};
		}, [text, animate, typingSpeed, clearTimeouts, reducedMotion]);

		// The one owner of the cursor blink. The cursor stays lit, without
		// blinking, when the user asks for reduced motion.
		useEffect(() => {
			setShowCursorState(true);
			if (!showCursor || reducedMotion) return;

			const interval = setInterval(() => {
				setShowCursorState((prev) => !prev);
			}, 530); // Terminal blink speed

			return () => clearInterval(interval);
		}, [showCursor, reducedMotion]);

		return (
			<Text
				ref={ref}
				id={id}
				color={color}
				className={classNames('typewriter-text-root', className)}
				{...rest}
				sx={{
					fontFamily: "'Courier New', monospace", // Terminal font
					minHeight: '1.2em',
					whiteSpace: 'pre-wrap', // Preserve spacing
					...sx,
				}}
			>
				{displayText}
				{showCursor && (
					<span
						aria-hidden="true"
						style={{
							opacity: showCursorState ? 1 : 0,
							transition: 'none', // The cursor blinks without a fade
						}}
					>
						{cursor}
					</span>
				)}
			</Text>
		);
	},
);

TypewriterText.displayName = 'TypewriterText';
