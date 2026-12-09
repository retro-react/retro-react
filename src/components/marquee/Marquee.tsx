/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Marquee.styled';

export type MarqueeSize = 'small' | 'medium' | 'large';

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The size of the Marquee.
	 *
	 * @default 'medium'
	 */
	size?: MarqueeSize;
	/**
	 * The text color of the Marquee. Accepts any CSS color.
	 *
	 * @default '#000000'
	 */
	color?: string;
	/**
	 * The duration of one full scroll as a CSS time value. A lower value
	 * scrolls faster.
	 *
	 * @default '10s'
	 */
	speed?: string;
	/**
	 * Space between the two copies of the content, as a CSS length.
	 *
	 * @default '1rem'
	 */
	gap?: string;
	/**
	 * If true, the Marquee pauses while it is hovered or holds keyboard focus.
	 *
	 * @default false
	 */
	pauseOnHover?: boolean;
	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Scrolls its children horizontally in a loop. The content is rendered twice
 * so the loop has no gap, and the second copy is hidden from assistive
 * technology. With `prefers-reduced-motion` the text stays still and the
 * marquee scrolls by hand instead.
 *
 * @example
 * <Marquee size="large" color="#ffffff" speed="10s">
 * 	Hello World!
 * </Marquee>
 */
export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(
	(
		{
			id,
			className,
			children,
			size = 'medium',
			color = '#000000',
			pauseOnHover = false,
			speed = '10s',
			gap = '1rem',
			sx,
			...rest
		},
		ref,
	) => {
		return (
			<Sc.MarqueeWrapper
				className={classNames('marquee-root', className, commonClassNames)}
				ref={ref}
				id={id}
				sx={sx}
				{...rest}
			>
				<Sc.MarqueeTrack $speed={speed} $pauseOnHover={pauseOnHover}>
					<Sc.MarqueeContent
						$gap={gap}
						$size={size}
						$color={color}
						className="marquee-content"
					>
						{children}
					</Sc.MarqueeContent>
					<Sc.MarqueeContent
						$gap={gap}
						$size={size}
						$color={color}
						className="marquee-content marquee-content-clone"
						aria-hidden="true"
					>
						{children}
					</Sc.MarqueeContent>
				</Sc.MarqueeTrack>
			</Sc.MarqueeWrapper>
		);
	},
);

Marquee.displayName = 'Marquee';
