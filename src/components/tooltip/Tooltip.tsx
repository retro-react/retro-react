/** @jsxImportSource theme-ui */
import React from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { Portal } from '../portal/Portal';
import * as Sc from './Tooltip.styled';

export type TooltipPositions = 'top' | 'bottom' | 'left' | 'right';
export type TooltipVariants = 'default' | 'help' | 'warning' | 'info';

export interface TooltipProps extends Omit<
	React.HTMLAttributes<HTMLDivElement>,
	'children'
> {
	/**
	 * The label for the Tooltip.
	 *
	 * @default undefined
	 */
	label?: string;
	/**
	 * The element the Tooltip describes. It must be a single element.
	 */
	children: React.ReactElement;
	/**
	 * The visual variant of the Tooltip.
	 * - default: Standard yellow info tooltip (Windows 95/98 style)
	 * - help: Help tooltip with question mark styling
	 * - warning: Warning tooltip with alert styling
	 * - info: Info tooltip with blue styling
	 *
	 * @default 'default'
	 */
	variant?: TooltipVariants;
	/**
	 * The position of the Tooltip.
	 *
	 * @default 'top'
	 */
	position?: TooltipPositions;
	/**
	 * The delay in milliseconds before the Tooltip appears on hover. Keyboard
	 * focus shows it at once.
	 *
	 * @default 500
	 */
	delay?: number;
	/**
	 * Theme-ui styling properties for the tooltip bubble.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

const setPosition = (
	wrapperRef: React.RefObject<HTMLElement | null>,
	tooltipRef: React.RefObject<HTMLElement | null>,
	position: TooltipPositions,
) => {
	if (!wrapperRef.current || !tooltipRef.current) return;

	// The child's own DOM node, whatever kind of component rendered it.
	const trigger = wrapperRef.current.firstElementChild ?? wrapperRef.current;
	const triggerRect = trigger.getBoundingClientRect();
	const tooltipRect = tooltipRef.current.getBoundingClientRect();
	const { innerWidth, innerHeight } = window;

	let top = 0;
	let left = 0;

	switch (position) {
		case 'top':
			top = triggerRect.top - tooltipRect.height - 10;
			left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
			break;
		case 'right':
			top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
			left = triggerRect.right + 10;
			break;
		case 'bottom':
			top = triggerRect.bottom + 10;
			left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
			break;
		case 'left':
			top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
			left = triggerRect.left - tooltipRect.width - 10;
			break;
	}

	top = Math.min(innerHeight - tooltipRect.height - 10, Math.max(10, top));
	left = Math.min(innerWidth - tooltipRect.width - 10, Math.max(10, left));

	tooltipRef.current.style.top = `${top}px`;
	tooltipRef.current.style.left = `${left}px`;
};

/**
 * A tooltip styled like the Windows 95/98 help bubbles. It has four variants:
 * - Default: Yellow info bubble (like Windows help tooltips)
 * - Help: Question mark style help tooltip
 * - Warning: Alert style warning tooltip
 * - Info: Blue informational tooltip
 *
 * @example
 * // Yellow Windows tooltip
 * <Tooltip label="This is a help tooltip">
 * 	<Button>Hover me</Button>
 * </Tooltip>
 *
 * // Warning tooltip
 * <Tooltip label="This action cannot be undone" variant="warning">
 * 	<Button>Delete</Button>
 * </Tooltip>
 */
export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
	(
		{
			label,
			variant = 'default',
			position = 'top',
			children,
			delay = 500,
			sx,
			className,
			onMouseEnter,
			onMouseLeave,
			onFocus,
			onBlur,
			...rest
		},
		ref,
	) => {
		const triggerRef = React.useRef<HTMLDivElement | null>(null);
		const setRefs = (node: HTMLDivElement | null) => {
			triggerRef.current = node;
			if (typeof ref === 'function') ref(node);
			else if (ref) ref.current = node;
		};
		const tooltipRef = React.useRef<HTMLDivElement | null>(null);

		const [visible, setVisible] = React.useState(false);
		const hoverTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(
			null,
		);
		const tooltipId = React.useId();

		React.useEffect(() => {
			if (!visible) return;
			const frame = requestAnimationFrame(() => {
				setPosition(triggerRef, tooltipRef, position);
			});
			return () => cancelAnimationFrame(frame);
		}, [visible, position]);

		React.useEffect(() => {
			if (!visible) return;
			const handleScroll = () => setPosition(triggerRef, tooltipRef, position);
			const handleResize = () => setPosition(triggerRef, tooltipRef, position);
			const handleKey = (e: KeyboardEvent) => {
				if (e.key === 'Escape') setVisible(false);
			};

			window.addEventListener('scroll', handleScroll, true);
			window.addEventListener('resize', handleResize);
			window.addEventListener('keydown', handleKey);

			return () => {
				window.removeEventListener('scroll', handleScroll, true);
				window.removeEventListener('resize', handleResize);
				window.removeEventListener('keydown', handleKey);
			};
		}, [visible, position]);

		React.useEffect(
			() => () => {
				if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
			},
			[],
		);

		const handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
			onMouseEnter?.(event);
			if (event.defaultPrevented) return;
			if (hoverTimeout.current) {
				clearTimeout(hoverTimeout.current);
			}
			hoverTimeout.current = setTimeout(() => {
				setVisible(true);
			}, delay);
		};

		const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
			onMouseLeave?.(event);
			if (event.defaultPrevented) return;
			if (hoverTimeout.current) {
				clearTimeout(hoverTimeout.current);
			}
			setVisible(false);
		};

		const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
			onFocus?.(event);
			if (event.defaultPrevented) return;
			if (hoverTimeout.current) {
				clearTimeout(hoverTimeout.current);
			}
			setVisible(true);
		};

		const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
			onBlur?.(event);
			if (event.defaultPrevented) return;
			if (hoverTimeout.current) {
				clearTimeout(hoverTimeout.current);
			}
			setVisible(false);
		};

		return (
			<Sc.TooltipWrapper
				ref={setRefs}
				className={className}
				{...rest}
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
				onFocus={handleFocus}
				onBlur={handleBlur}
			>
				{React.cloneElement(children as React.ReactElement<any>, {
					'aria-describedby': classNames(
						(children as React.ReactElement<any>).props['aria-describedby'],
						tooltipId,
					),
				})}
				<Portal>
					<Sc.TooltipContent
						ref={tooltipRef}
						id={tooltipId}
						role="tooltip"
						$visible={visible}
						$variant={variant}
						data-position={position}
						data-state={visible ? 'open' : 'closed'}
						className={classNames('tooltip-root', commonClassNames)}
						sx={sx}
					>
						{label}
					</Sc.TooltipContent>
				</Portal>
			</Sc.TooltipWrapper>
		);
	},
);

Tooltip.displayName = 'Tooltip';
