/** @jsxImportSource theme-ui */
import { forwardRef, MouseEventHandler } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import type { ComponentColors } from '../../utils/getColorScheme';
import { Portal } from '../portal/Portal';
import * as Sc from './Alert.styled';

export type AlertColor = ComponentColors;
export type AlertPosition =
	'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

const availablePositions = {
	'bottom-left': {
		bottom: 10,
		left: 10,
	},
	'bottom-right': {
		bottom: 10,
		right: 10,
	},
	'top-left': {
		top: 10,
		left: 10,
	},
	'top-right': {
		top: 10,
		right: 10,
	},
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Controls a floating alert. When this is set, the Alert renders in a
	 * Portal at `position` while `true` and renders nothing while `false`. It
	 * does not close itself: set this to `false` from `onClose`. Leave it
	 * undefined to render the Alert inline.
	 *
	 * @default undefined
	 */
	open?: boolean;
	/**
	 * The position of the Alert. Only works if `open` is passed.
	 *
	 * @default 'bottom-left'
	 */
	position?: AlertPosition;
	/**
	 * The color of the Alert.
	 *
	 * @default 'primary'
	 */
	color?: AlertColor;
	/**
	 * The title of the Alert.
	 *
	 * @default ''
	 */
	title?: string;
	/**
	 * Show close button.
	 *
	 * @default false
	 */
	showCloseButton?: boolean;
	/**
	 * Fires when the close button is clicked.
	 *
	 * @default undefined
	 */
	onClose?: MouseEventHandler<HTMLButtonElement>;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A message box for a status that affects the page or a part of it.
 * Render it directly, or control its visibility with the `open` prop.
 *
 * @example
 * <Alert color="success" title="Success">
 * 	Your account has been created.
 * </Alert>
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(
	(
		{
			id,
			className,
			open,
			color = 'primary',
			position = 'bottom-left',
			title = '',
			showCloseButton = false,
			onClose,
			children,
			sx,
			...rest
		},
		ref,
	) => {
		const isOpenProp = open !== undefined;

		const AlertComponent = (
			<Sc.Alert
				id={id}
				$color={color}
				$isOpenProp={isOpenProp}
				$position={position}
				$hasCloseButton={showCloseButton}
				sx={sx}
				ref={ref}
				role="alert"
				className={classNames('alert-root', className, commonClassNames)}
				{...rest}
			>
				{showCloseButton && (
					<Sc.CloseButton
						type="button"
						className="alert-close-button"
						onClick={onClose}
						aria-label="Close alert"
						$color={color}
					/>
				)}
				{title && <Sc.Title className="alert-title">{title}</Sc.Title>}
				{children}
			</Sc.Alert>
		);

		if (open !== undefined) {
			return open ? (
				<Portal
					position={
						availablePositions[position]
							? availablePositions[position]
							: availablePositions['bottom-left']
					}
				>
					{AlertComponent}
				</Portal>
			) : null;
		}

		return AlertComponent;
	},
);

Alert.displayName = 'Alert';
