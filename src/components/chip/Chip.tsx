/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Chip.styled';

export type ChipColor =
	| 'primary'
	| 'secondary'
	| 'success'
	| 'error'
	| 'warn'
	| 'greyscale'
	| 'highlight';

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The color of the Chip. `greyscale` is the plain grey look, the others
	 * fill the Chip with a color of the 16-color Windows palette.
	 *
	 * @default 'greyscale'
	 */
	color?: ChipColor;
	/**
	 * Theme UI styles for the root element.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Chips are used to represent small blocks of information. A Chip is drawn
 * like a status bar field. Pass the `onClick` or `onKeyDown` prop to make it
 * clickable, which draws it like a button.
 *
 * @example
 * <Chip color="success">
 * 	AB
 * </Chip>
 */
export const Chip = forwardRef<HTMLDivElement, ChipProps>(
	({ id, className, color = 'greyscale', children, sx, ...rest }, ref) => {
		const isClickable = !!rest.onClick || !!rest.onKeyDown;

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			rest.onKeyDown?.(event);

			if (
				rest.onClick &&
				!event.defaultPrevented &&
				(event.key === 'Enter' || event.key === ' ')
			) {
				event.preventDefault();
				// A real click, so the handler gets the mouse event it is typed for.
				event.currentTarget.click();
			}
		};

		return (
			<Sc.Chip
				id={id}
				sx={sx}
				ref={ref}
				$color={color}
				$clickable={isClickable}
				className={classNames('chip-root', className, commonClassNames)}
				{...rest}
				{...(isClickable && {
					role: 'button',
					tabIndex: 0,
					onKeyDown: handleKeyDown,
				})}
			>
				{children}
			</Sc.Chip>
		);
	},
);

Chip.displayName = 'Chip';
