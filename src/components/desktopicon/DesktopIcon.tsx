/** @jsxImportSource theme-ui */
import { forwardRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './DesktopIcon.styled';

export interface DesktopIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * The icon image, drawn in a 32px slot.
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Text shown under the icon. `children` works as well.
	 *
	 * @default undefined
	 */
	label?: React.ReactNode;
	/**
	 * Controlled selected state.
	 *
	 * @default undefined
	 */
	selected?: boolean;
	/**
	 * Initial selected state when uncontrolled.
	 *
	 * @default false
	 */
	defaultSelected?: boolean;
	/**
	 * Fires with `true` on click or Space and with `false` when focus leaves
	 * a selected icon.
	 *
	 * @default undefined
	 */
	onSelectionChange?: (selected: boolean) => void;
	/**
	 * Fires on double click and on Enter.
	 *
	 * @default undefined
	 */
	onOpen?: () => void;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A desktop shortcut: an icon above a label. A single click selects it and a
 * double click or Enter opens it. The label is white, as on the Windows 95
 * desktop, so place it on a dark background or set the colour with `sx`.
 *
 * @example
 * <DesktopIcon icon={<ComputerIcon />} label="My Computer" onOpen={open} />
 */
export const DesktopIcon = forwardRef<HTMLButtonElement, DesktopIconProps>(
	(
		{
			className,
			children,
			icon,
			label,
			selected,
			defaultSelected = false,
			onSelectionChange,
			onOpen,
			sx,
			onClick,
			onDoubleClick,
			onKeyDown,
			onBlur,
			...rest
		},
		ref,
	) => {
		const [internalSelected, setInternalSelected] = useState(defaultSelected);
		const isSelected = selected ?? internalSelected;

		const select = (next: boolean) => {
			if (next === isSelected) return;
			if (selected === undefined) setInternalSelected(next);
			onSelectionChange?.(next);
		};

		return (
			<Sc.DesktopIcon
				ref={ref}
				type="button"
				sx={sx}
				aria-pressed={isSelected}
				className={classNames('desktopicon-root', className, commonClassNames)}
				{...rest}
				onClick={(event) => {
					onClick?.(event);
					if (event.defaultPrevented) return;
					// Safari does not focus a clicked button, and deselection
					// relies on blur.
					event.currentTarget.focus();
					select(true);
				}}
				onDoubleClick={(event) => {
					onDoubleClick?.(event);
					if (!event.defaultPrevented) onOpen?.();
				}}
				onKeyDown={(event) => {
					onKeyDown?.(event);
					if (event.defaultPrevented || event.key !== 'Enter') return;
					// Stops the native click so Enter opens instead of selecting.
					event.preventDefault();
					onOpen?.();
				}}
				onBlur={(event) => {
					onBlur?.(event);
					if (!event.defaultPrevented) select(false);
				}}
			>
				<Sc.DesktopIconImage className="desktopicon-image" aria-hidden="true">
					{icon}
				</Sc.DesktopIconImage>
				<Sc.DesktopIconLabel className="desktopicon-label">
					{label ?? children}
				</Sc.DesktopIconLabel>
			</Sc.DesktopIcon>
		);
	},
);

DesktopIcon.displayName = 'DesktopIcon';
