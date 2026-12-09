/** @jsxImportSource theme-ui */
import { forwardRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Pager.styled';

export type PagerVariant = 'default' | 'terminal' | 'retro' | 'amber';

export interface PagerProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * List of messages or notifications to be displayed on the pager screen.
	 */
	messages: string[];

	/**
	 * Called with the index of the newly shown message after the PREV or NEXT
	 * button is pressed.
	 */
	onButtonPress?: (currentIndex: number) => void;

	/**
	 * The visual variant of the Pager.
	 * The case is always grey. The variant sets the screen colours.
	 * - default: Dark green screen with green text
	 * - terminal: Near-black screen with bright green text
	 * - retro: Navy screen with blue text
	 * - amber: Brown screen with amber text
	 *
	 * @default 'default'
	 */
	variant?: PagerVariant;

	/**
	 * The brand label shown above the screen.
	 *
	 * @default 'RETROCOM-90'
	 */
	deviceLabel?: React.ReactNode;

	/**
	 * Content of the previous-message button. Override for localization.
	 *
	 * @default '◀ PREV'
	 */
	prevLabel?: React.ReactNode;

	/**
	 * Content of the next-message button. Override for localization.
	 *
	 * @default 'NEXT ▶'
	 */
	nextLabel?: React.ReactNode;

	/**
	 * Renders the page indicator from the current and total counts.
	 * Override for localization.
	 *
	 * @default (current, total) => `${current} / ${total}`
	 */
	renderPageIndicator?: (current: number, total: number) => React.ReactNode;

	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A pager (beeper) display that cycles through a list of messages with
 * PREV/NEXT buttons.
 *
 * @example
 * <Pager
 *   variant="terminal"
 *   messages={['NEW MESSAGE', 'CALL HOME', 'MEETING @ 3PM']}
 * />
 *
 * @example
 * // Localized
 * <Pager
 *   messages={mensajes}
 *   prevLabel="◀ ANTERIOR"
 *   nextLabel="SIGUIENTE ▶"
 *   renderPageIndicator={(c, t) => `${c} de ${t}`}
 * />
 */
export const Pager = forwardRef<HTMLDivElement, PagerProps>(
	(
		{
			messages,
			onButtonPress,
			variant = 'default',
			deviceLabel = 'RETROCOM-90',
			prevLabel = '◀ PREV',
			nextLabel = 'NEXT ▶',
			renderPageIndicator = (current, total) => `${current} / ${total}`,
			className,
			id,
			sx,
			...rest
		},
		ref,
	) => {
		const [index, setIndex] = useState(0);

		const isEmpty = messages.length === 0;
		// The list shrank below the index: go back to the first message. Adjusting
		// during render avoids a frame with an empty screen.
		if (index !== 0 && index >= messages.length) setIndex(0);
		const currentIndex = index < messages.length ? index : 0;

		const handleNext = () => {
			if (isEmpty) return;
			const nextIndex = (currentIndex + 1) % messages.length;
			setIndex(nextIndex);
			onButtonPress?.(nextIndex);
		};

		const handlePrevious = () => {
			if (isEmpty) return;
			const prevIndex = (currentIndex - 1 + messages.length) % messages.length;
			setIndex(prevIndex);
			onButtonPress?.(prevIndex);
		};

		return (
			<Sc.PagerBody
				ref={ref}
				id={id}
				sx={sx}
				className={classNames('pager-root', className, commonClassNames)}
				{...rest}
			>
				<Sc.PagerHeader>
					<Sc.PagerLabel>{deviceLabel}</Sc.PagerLabel>
					<Sc.StatusIndicator $variant={variant} aria-hidden="true" />
				</Sc.PagerHeader>
				<Sc.PagerScreen $variant={variant}>
					<Sc.MessageContainer aria-live="polite">
						{!isEmpty && (
							<Sc.MessageSlide key={currentIndex} $variant={variant}>
								{messages[currentIndex]}
							</Sc.MessageSlide>
						)}
					</Sc.MessageContainer>
				</Sc.PagerScreen>
				<Sc.PageIndicator>
					{renderPageIndicator(isEmpty ? 0 : currentIndex + 1, messages.length)}
				</Sc.PageIndicator>
				<Sc.ButtonGroup>
					<Sc.PagerButton
						type="button"
						onClick={handlePrevious}
						disabled={isEmpty}
					>
						{prevLabel}
					</Sc.PagerButton>
					<Sc.PagerButton type="button" onClick={handleNext} disabled={isEmpty}>
						{nextLabel}
					</Sc.PagerButton>
				</Sc.ButtonGroup>
			</Sc.PagerBody>
		);
	},
);

Pager.displayName = 'Pager';
