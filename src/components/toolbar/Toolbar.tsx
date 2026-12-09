/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Toolbar.styled';

export type ToolbarSize = 'small' | 'medium' | 'large';

export interface ToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * `ToolbarButton` and `ToolbarSeparator` elements.
	 */
	children?: React.ReactNode;
	/**
	 * Size of the buttons. Use small for 16px icons, large for 32px icons.
	 *
	 * @default 'medium'
	 */
	size?: ToolbarSize;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

const BUTTONS = 'button:not(:disabled)';

/**
 * A Windows 98 style toolbar. The whole bar is one tab stop: Left and Right
 * arrows, Home and End move between its buttons.
 *
 * @example
 * <Toolbar aria-label="Formatting">
 * 	<ToolbarButton aria-label="Bold" active>B</ToolbarButton>
 * 	<ToolbarSeparator />
 * 	<ToolbarButton>Print</ToolbarButton>
 * </Toolbar>
 */
export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(
	(
		{ className, children, size = 'medium', sx, onKeyDown, onFocus, ...rest },
		ref,
	) => {
		const rootRef = useRef<HTMLDivElement | null>(null);

		const getButtons = () =>
			Array.from(
				rootRef.current?.querySelectorAll<HTMLButtonElement>(BUTTONS) ?? [],
			);

		const setTabStop = (target: HTMLElement | undefined) => {
			getButtons().forEach((button) => {
				button.tabIndex = button === target ? 0 : -1;
			});
		};

		// The tab stop is kept in the DOM, not in React state, so buttons
		// wrapped in a Tooltip or another component still take part. This runs
		// after every render to pick up added, removed and disabled buttons.
		const syncTabStop = () => {
			const buttons = getButtons();
			setTabStop(buttons.find((button) => button.tabIndex === 0) ?? buttons[0]);
		};
		useEffect(syncTabStop);

		// A wrapped button can become disabled without the toolbar rendering.
		useEffect(() => {
			const root = rootRef.current;
			if (!root || typeof MutationObserver === 'undefined') return;
			const observer = new MutationObserver(syncTabStop);
			observer.observe(root, {
				subtree: true,
				childList: true,
				attributeFilter: ['disabled'],
			});
			return () => observer.disconnect();
			// eslint-disable-next-line react-hooks/exhaustive-deps
		}, []);

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented) return;

			const buttons = getButtons();
			const currentIndex = buttons.indexOf(
				document.activeElement as HTMLButtonElement,
			);
			if (currentIndex < 0) return;
			const last = buttons.length - 1;

			let nextIndex: number;
			switch (event.key) {
				case 'ArrowRight':
					nextIndex = currentIndex === last ? 0 : currentIndex + 1;
					break;
				case 'ArrowLeft':
					nextIndex = currentIndex === 0 ? last : currentIndex - 1;
					break;
				case 'Home':
					nextIndex = 0;
					break;
				case 'End':
					nextIndex = last;
					break;
				default:
					return;
			}
			event.preventDefault();
			buttons[nextIndex].focus();
		};

		const setRefs = (node: HTMLDivElement | null) => {
			rootRef.current = node;
			if (typeof ref === 'function') ref(node);
			else if (ref) ref.current = node;
		};

		return (
			<Sc.Toolbar
				ref={setRefs}
				sx={sx}
				role="toolbar"
				$size={size}
				className={classNames('toolbar-root', className, commonClassNames)}
				{...rest}
				onKeyDown={handleKeyDown}
				onFocus={(event) => {
					onFocus?.(event);
					if (event.target.matches(BUTTONS)) setTabStop(event.target);
				}}
			>
				{children}
			</Sc.Toolbar>
		);
	},
);

Toolbar.displayName = 'Toolbar';

export interface ToolbarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * Shows the button as toggled on. Leave it out for a plain command button.
	 *
	 * @default undefined
	 */
	active?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A toolbar button. It is flat until hovered, focused or pressed. Give
 * icon-only buttons an `aria-label`.
 */
export const ToolbarButton = forwardRef<HTMLButtonElement, ToolbarButtonProps>(
	({ className, children, active, sx, ...rest }, ref) => (
		<Sc.ToolbarButton
			ref={ref}
			type="button"
			sx={sx}
			aria-pressed={active}
			className={classNames('toolbarbutton-root', className, commonClassNames)}
			{...rest}
		>
			{children}
		</Sc.ToolbarButton>
	),
);

ToolbarButton.displayName = 'ToolbarButton';

export interface ToolbarSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Etched vertical line between groups of toolbar buttons.
 */
export const ToolbarSeparator = forwardRef<
	HTMLDivElement,
	ToolbarSeparatorProps
>(({ className, sx, ...rest }, ref) => (
	<Sc.ToolbarSeparator
		ref={ref}
		sx={sx}
		role="separator"
		aria-orientation="vertical"
		className={classNames('toolbarseparator-root', className, commonClassNames)}
		{...rest}
	/>
));

ToolbarSeparator.displayName = 'ToolbarSeparator';
