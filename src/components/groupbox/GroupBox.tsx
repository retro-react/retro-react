/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './GroupBox.styled';

export interface GroupBoxProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
	/**
	 * Caption that sits on the top edge of the frame. Rendered as the
	 * fieldset's `legend`, so it also names the group for assistive tech.
	 *
	 * @default undefined
	 */
	label?: React.ReactNode;
	/**
	 * Disables every form control inside the group and greys out the label.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * An etched frame with a caption, used to group related controls in a
 * dialog. It has no background of its own and shows the surface behind it.
 *
 * @example
 * <GroupBox label="Wallpaper">
 * 	<Radio name="wallpaper" label="Tile" />
 * 	<Radio name="wallpaper" label="Center" />
 * </GroupBox>
 */
export const GroupBox = forwardRef<HTMLFieldSetElement, GroupBoxProps>(
	({ label, disabled = false, className, sx, children, ...rest }, ref) => (
		<Sc.GroupBox
			ref={ref}
			disabled={disabled}
			sx={sx}
			className={classNames('groupbox-root', className, commonClassNames)}
			{...rest}
		>
			{label !== undefined && (
				<Sc.Legend className="groupbox-legend">{label}</Sc.Legend>
			)}
			{children}
		</Sc.GroupBox>
	),
);

GroupBox.displayName = 'GroupBox';
