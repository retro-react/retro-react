/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { SYS } from '../../constants/system';
import { classNames } from '../../utils/classNames';
import {
	ColorGradients,
	getColorGradientOptions,
} from '../../utils/getColorGradients';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The orientation of the divider.
	 *
	 * @default 'horizontal'
	 */
	orientation?: 'vertical' | 'horizontal';
	/**
	 * The color of the divider. Without it the divider is the etched line
	 * Windows draws between groups of controls: a grey line with a white one
	 * beside it. With it the divider is a 2px bar in that color or gradient.
	 *
	 * @default undefined
	 */
	color?: ColorGradients;
	/**
	 * Whether the divider should be a flex item. If `true`, the divider will fit to the width of its container and will not be full width.
	 *
	 * @default false
	 */
	flexItem?: boolean;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A divider between sections. It is an etched line by default and a solid or
 * gradient bar when the `color` prop is set.
 */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(
	(
		{
			sx,
			className,
			orientation = 'horizontal',
			color,
			flexItem = false,
			...rest
		},
		ref,
	) => {
		const colorOptions = color ? getColorGradientOptions(color) : [];
		const isGradient = colorOptions.length > 1;
		const direction = orientation === 'horizontal' ? 'to right' : 'to bottom';
		// Grey first, white second: the line looks cut into the surface.
		const etched = `linear-gradient(${
			orientation === 'horizontal' ? 'to bottom' : 'to right'
		}, ${SYS.buttonShadow} 50%, ${SYS.buttonHighlight} 50%)`;

		return (
			<div
				role="separator"
				aria-orientation={orientation}
				{...rest}
				ref={ref}
				className={classNames('divider-root', className, commonClassNames)}
				sx={{
					width: orientation === 'vertical' ? '2px' : '100%',
					height: orientation === 'horizontal' ? '2px' : '100%',
					flexShrink: 0,
					background: !color || isGradient ? undefined : colorOptions[0],
					backgroundImage: !color
						? etched
						: isGradient
							? `linear-gradient(${direction}, ${colorOptions.join(', ')})`
							: undefined,
					alignSelf: flexItem ? 'stretch' : undefined,
					...sx,
				}}
			/>
		);
	},
);

Divider.displayName = 'Divider';
