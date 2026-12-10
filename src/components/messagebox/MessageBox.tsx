/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useId, useState } from 'react';
import { BLACK, WHITE } from '../../constants/colors';
import { SYS } from '../../constants/system';
import { classNames } from '../../utils/classNames';
import { Button } from '../button';
import { Modal, ModalProps } from '../modal';
import * as Sc from './MessageBox.styled';

export type MessageBoxIcon = 'info' | 'warning' | 'error' | 'question';
export type MessageBoxButtons =
	'ok' | 'okCancel' | 'yesNo' | 'yesNoCancel' | 'retryCancel';
export type MessageBoxAction = 'ok' | 'cancel' | 'yes' | 'no' | 'retry';

export interface MessageBoxProps extends Omit<ModalProps, 'color'> {
	/**
	 * Whether the message box is shown.
	 *
	 * @default false
	 */
	open?: boolean;
	/**
	 * Called whenever the box should close: after any button, on Escape, on
	 * the title bar close button and on a backdrop click.
	 *
	 * @default undefined
	 */
	onClose?: ModalProps['onClose'];
	/**
	 * Text in the title bar.
	 *
	 * @default 'Dialog'
	 */
	title?: string;
	/**
	 * The message. It is announced as the dialog's description.
	 *
	 * @default undefined
	 */
	children?: React.ReactNode;
	/**
	 * Icon shown left of the message: one of the four built-in icons or any
	 * node of your own.
	 *
	 * @default undefined
	 */
	icon?: MessageBoxIcon | React.ReactNode;
	/**
	 * Which set of buttons to show.
	 *
	 * @default 'ok'
	 */
	buttons?: MessageBoxButtons;
	/**
	 * Called with the chosen action before `onClose`. Escape, the close
	 * button and the backdrop report `'cancel'` when the box has a Cancel
	 * button. Without one they only call `onClose`, so dismissing a yes/no
	 * box is not reported as an answer.
	 *
	 * @default undefined
	 */
	onAction?: (action: MessageBoxAction) => void;
	/**
	 * The button that takes initial focus and answers Enter.
	 *
	 * @default the first button
	 */
	defaultButton?: MessageBoxAction;
	/**
	 * Replacement button captions, for translation.
	 *
	 * @default { ok: 'OK', cancel: 'Cancel', yes: 'Yes', no: 'No', retry: 'Retry' }
	 */
	labels?: Partial<Record<MessageBoxAction, string>>;
}

// The default button's black frame is drawn inside the button, with the
// raised edge one pixel further in.
const DEFAULT_FRAME = {
	borderColor: SYS.windowFrame,
	boxShadow: `inset 1px 1px 0 ${SYS.buttonHighlight}, inset -1px -1px 0 ${SYS.buttonDkShadow}, inset 2px 2px 0 ${SYS.buttonLight}, inset -2px -2px 0 ${SYS.buttonShadow}`,
};

const ACTIONS: Record<MessageBoxButtons, MessageBoxAction[]> = {
	ok: ['ok'],
	okCancel: ['ok', 'cancel'],
	yesNo: ['yes', 'no'],
	yesNoCancel: ['yes', 'no', 'cancel'],
	retryCancel: ['retry', 'cancel'],
};

const LABELS: Record<MessageBoxAction, string> = {
	ok: 'OK',
	cancel: 'Cancel',
	yes: 'Yes',
	no: 'No',
	retry: 'Retry',
};

const BLUE = '#0000ff';
const RED = '#ff0000';
const YELLOW = '#ffff00';

// Turns rows of `#` marks into a path of 2x2 squares.
const pixels = (rows: string[], x: number, y: number) =>
	rows
		.flatMap((row, r) =>
			Array.from(row, (mark, c) =>
				mark === '#' ? `M${x + c * 2} ${y + r * 2}h2v2h-2z` : '',
			),
		)
		.join('');

const GLYPHS: Record<MessageBoxIcon, React.ReactNode> = {
	info: (
		<>
			<circle
				cx="16"
				cy="16"
				r="14"
				fill={BLUE}
				stroke={BLACK}
				strokeWidth="2"
			/>
			<path
				fill={WHITE}
				d={pixels(
					['.##.', '.##.', '....', '###.', '.##.', '.##.', '.##.', '####'],
					12,
					8,
				)}
			/>
		</>
	),
	warning: (
		<>
			<path
				d="M16 3L30 29H2z"
				fill={YELLOW}
				stroke={BLACK}
				strokeWidth="2"
				strokeLinejoin="miter"
			/>
			<path
				fill={BLACK}
				d={pixels(['##', '##', '##', '##', '##', '..', '##'], 14, 11)}
			/>
		</>
	),
	error: (
		<>
			<circle
				cx="16"
				cy="16"
				r="14"
				fill={RED}
				stroke={BLACK}
				strokeWidth="2"
			/>
			<path
				fill={WHITE}
				d={pixels(
					[
						'##....##',
						'.##..##.',
						'..####..',
						'...##...',
						'..####..',
						'.##..##.',
						'##....##',
					],
					8,
					9,
				)}
			/>
		</>
	),
	question: (
		<>
			<path d="M9 22L7 31L17 24z" fill={WHITE} stroke={BLACK} strokeWidth="2" />
			<circle
				cx="16"
				cy="14"
				r="12"
				fill={WHITE}
				stroke={BLACK}
				strokeWidth="2"
			/>
			<path d="M10 22L9 28L16 24z" fill={WHITE} />
			<path
				fill={BLUE}
				d={pixels(
					['.###.', '##.##', '...##', '..##.', '.##..', '.....', '.##..'],
					11,
					7,
				)}
			/>
		</>
	),
};

/**
 * A modal message with an icon and a standard set of buttons, like the
 * Windows `MessageBox` call. The default button takes focus when the box
 * opens and answers Enter; Escape cancels.
 *
 * @example
 * <MessageBox
 * 	open={open}
 * 	title="Confirm File Delete"
 * 	icon="question"
 * 	buttons="yesNo"
 * 	onAction={(action) => action === 'yes' && remove()}
 * 	onClose={() => setOpen(false)}
 * >
 * 	Are you sure you want to send 'Readme.txt' to the Recycle Bin?
 * </MessageBox>
 */
export const MessageBox = forwardRef<HTMLDivElement, MessageBoxProps>(
	(
		{
			className,
			children,
			icon,
			buttons = 'ok',
			onAction,
			onClose,
			defaultButton,
			labels,
			onKeyDown,
			...rest
		},
		ref,
	) => {
		const messageId = useId();
		const actions = ACTIONS[buttons];
		const defaultAction =
			defaultButton !== undefined && actions.includes(defaultButton)
				? defaultButton
				: actions[0];
		// Escape, the close button and the backdrop mean Cancel when there is a
		// Cancel button. Otherwise they only call `onClose`, so a dismissed
		// Yes/No box is not mistaken for an answer.
		const dismissAction = actions.includes('cancel') ? 'cancel' : undefined;

		// Modal focuses its first control once the portal has mounted. Tracking
		// the button in state makes this effect run after that one.
		const [defaultElement, setDefaultElement] =
			useState<HTMLButtonElement | null>(null);

		useEffect(() => {
			defaultElement?.focus();
		}, [defaultElement]);

		const choose = (
			action: MessageBoxAction | undefined,
			event: Parameters<NonNullable<ModalProps['onClose']>>[0],
		) => {
			if (action) onAction?.(action);
			onClose?.(event);
		};

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || event.key !== 'Enter') return;
			// Enter that confirms an IME composition is not a dialog action.
			if (event.nativeEvent.isComposing) return;
			// A focused button or link handles Enter by itself.
			if ((event.target as HTMLElement).closest('button, a, textarea')) return;
			event.preventDefault();
			choose(defaultAction, event.nativeEvent);
		};

		return (
			<Modal
				ref={ref}
				role="alertdialog"
				aria-describedby={messageId}
				className={classNames('messagebox-root', className)}
				onClose={(event) => choose(dismissAction, event)}
				onKeyDown={handleKeyDown}
				{...rest}
			>
				<Sc.Body>
					{icon !== undefined && icon !== null && icon !== false && (
						<Sc.Icon className="messagebox-icon" aria-hidden="true">
							{typeof icon === 'string' &&
							Object.prototype.hasOwnProperty.call(GLYPHS, icon) ? (
								<svg
									width="32"
									height="32"
									viewBox="0 0 32 32"
									shapeRendering="crispEdges"
									focusable="false"
								>
									{GLYPHS[icon as MessageBoxIcon]}
								</svg>
							) : (
								icon
							)}
						</Sc.Icon>
					)}
					<Sc.Message className="messagebox-message">
						<div id={messageId}>{children}</div>
					</Sc.Message>
				</Sc.Body>
				<Sc.Buttons className="messagebox-buttons">
					{actions.map((action) => (
						<Button
							key={action}
							ref={action === defaultAction ? setDefaultElement : undefined}
							type="button"
							variant="secondary"
							data-default={action === defaultAction || undefined}
							sx={action === defaultAction ? DEFAULT_FRAME : undefined}
							onClick={(event) => choose(action, event)}
						>
							{labels?.[action] ?? LABELS[action]}
						</Button>
					))}
				</Sc.Buttons>
			</Modal>
		);
	},
);

MessageBox.displayName = 'MessageBox';
