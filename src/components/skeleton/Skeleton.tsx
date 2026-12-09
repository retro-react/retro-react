/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { StyledSkeleton } from './Skeleton.styled';

export type SkeletonShape = 'rectangle' | 'circle';
export type SkeletonEffect = 'scanlines' | 'dither' | 'processing';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The height of the skeleton. Numbers are pixels.
	 *
	 * @default '20px'
	 */
	height?: string | number;
	/**
	 * The shape of the skeleton. For a circle, the height will also be used for the width.
	 *
	 * @default 'rectangle'
	 */
	shape?: SkeletonShape;
	/**
	 * The fill of the skeleton.
	 * - dither: still white and grey dither
	 * - scanlines: white and grey lines that scroll down
	 * - processing: navy progress bar blocks that move to the right
	 *
	 * @default 'dither'
	 */
	effect?: SkeletonEffect;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A loading placeholder with a sunken 1px edge. The `effect` prop picks the
 * fill: dither (the default), scan lines or processing.
 *
 * @example
 * <Container>
 * 		<Skeleton height="20px" effect="scanlines" />
 * 		<Skeleton height="20px" effect="dither" />
 * 		<Skeleton height="40px" shape="circle" effect="processing" />
 * </Container>
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
	(
		{
			height = '20px',
			shape = 'rectangle',
			effect = 'dither',
			sx,
			className,
			...rest
		},
		ref,
	) => {
		return (
			<StyledSkeleton
				ref={ref}
				className={classNames('skeleton-root', className, commonClassNames)}
				$shape={shape}
				$height={height}
				$effect={effect}
				sx={sx}
				{...rest}
			/>
		);
	},
);

Skeleton.displayName = 'Skeleton';
