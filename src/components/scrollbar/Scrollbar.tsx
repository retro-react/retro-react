/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { GlobalScrollbarStyles } from './GlobalScrollbarStyles';

export type ScrollbarVariant = 'default' | 'windows' | 'terminal' | 'amber';

export interface ScrollbarProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The variant of the Scrollbar.
	 * - default: Windows 95/98 scrollbar with a raised thumb, arrow buttons
	 *   and a dithered track
	 * - windows: the same scrollbar with a darker thumb
	 * - terminal: Dark terminal-style scrollbar with green accents
	 * - amber: Amber terminal scrollbar
	 *
	 * @default 'default'
	 */
	variant?: ScrollbarVariant;

	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Restyles the scrollbars of the content inside it. It has four variants:
 * - Default: Windows 95/98 scrollbar with a raised thumb, arrow buttons and
 *   a dithered track
 * - Windows: the same scrollbar with a darker thumb
 * - Terminal: dark scrollbar with green accents
 * - Amber: amber terminal scrollbar
 *
 * Only works on Chrome, Edge, Safari and other browsers that support the
 * `::-webkit-scrollbar` pseudo element. Other browsers show their native
 * scrollbars.
 *
 * The element that scrolls is yours. Give it `tabIndex={0}`, a role and a
 * name so that keyboard users can reach and scroll it.
 *
 * @example
 * // Windows 95 scrollbar
 * <Scrollbar variant="default">
 * 	<div
 * 		tabIndex={0}
 * 		role="region"
 * 		aria-label="Release notes"
 * 		style={{ height: 200, overflow: 'auto' }}
 * 	>
 * 		Long content here...
 * 	</div>
 * </Scrollbar>
 *
 * // Terminal style scrollbar
 * <Scrollbar variant="terminal">
 * 	<div
 * 		tabIndex={0}
 * 		role="region"
 * 		aria-label="Log"
 * 		style={{ height: 200, overflow: 'auto' }}
 * 	>
 * 		Terminal content...
 * 	</div>
 * </Scrollbar>
 */
export const Scrollbar = forwardRef<HTMLDivElement, ScrollbarProps>(
	({ id, className, children, variant = 'default', sx, ...rest }, ref) => {
		return (
			<>
				<GlobalScrollbarStyles variant={variant} />
				<div
					ref={ref}
					id={id}
					sx={sx}
					className={classNames(
						'scrollbar-root',
						`scrollbar--${variant}`,
						variant,
						className,
						commonClassNames,
					)}
					{...rest}
				>
					{children}
				</div>
			</>
		);
	},
);

Scrollbar.displayName = 'Scrollbar';
