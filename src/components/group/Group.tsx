/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames as cx } from '../../utils/classNames';

export interface GroupProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content of the group.
	 */
	children: React.ReactNode;

	/**
	 * The gap between each child element.
	 *
	 * @default '10px'
	 */
	gap?: string;

	/**
	 * The direction of the group.
	 * Can be either 'row' or 'column'.
	 *
	 * @default 'row'
	 */
	direction?: 'row' | 'column';
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Group is a simple layout component that provides a way to group and apply layout to its children.
 *
 * @example
 * <Group gap="20px" direction="row">
 *   <Chip color="success">AB</Chip>
 *   <Chip color="error">CD</Chip>
 * </Group>
 */
export const Group = forwardRef<HTMLDivElement, GroupProps>(
	(
		{
			children,
			gap = '10px',
			direction = 'row',
			id,
			className,
			style,
			sx,
			...rest
		},
		ref,
	) => {
		return (
			<div
				id={id}
				ref={ref}
				sx={sx}
				className={cx('group-root', className, commonClassNames)}
				style={{
					display: 'flex',
					gap: gap,
					flexDirection: direction,
					...style,
				}}
				{...rest}
			>
				{children}
			</div>
		);
	},
);

Group.displayName = 'Group';
