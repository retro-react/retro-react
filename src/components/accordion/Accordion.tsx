/** @jsxImportSource theme-ui */
import {
	forwardRef,
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
} from 'react';
import React from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './Accordion.styled';

export interface AccordionProps extends Omit<
	React.HTMLAttributes<HTMLDivElement>,
	'onToggle'
> {
	/**
	 * The title of the accordion.
	 */
	title: string;
	/**
	 * Icon to display in the header (optional).
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * The content of the accordion.
	 *
	 * @default undefined
	 */
	children?: string | React.ReactNode | React.ReactNode[];
	/**
	 * Whether the accordion is initially open.
	 *
	 * @default false
	 */
	defaultOpen?: boolean;
	/**
	 * Controls the open state of the accordion. When provided, the accordion is controlled.
	 *
	 * @default undefined
	 */
	open?: boolean;
	/**
	 * Whether the accordion is disabled.
	 *
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Whether the accordion is in a loading state.
	 *
	 * @default false
	 */
	loading?: boolean;
	/**
	 * Callback when accordion state changes.
	 *
	 * @default undefined
	 */
	onToggle?: (isOpen: boolean) => void;
	/**
	 * Same as `onToggle`, under the name the other components use. If both
	 * are given, both run.
	 *
	 * @default undefined
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Whether to animate the expansion/collapse.
	 *
	 * @default true
	 */
	animated?: boolean;
	/**
	 * Icon shown in the header while the accordion is closed. The default is
	 * a right-pointing arrow.
	 *
	 * @default undefined
	 */
	expandIcon?: React.ReactNode;
	/**
	 * Icon shown in the header while the accordion is open. The default is a
	 * down-pointing arrow.
	 *
	 * @default undefined
	 */
	collapseIcon?: React.ReactNode;
	/**
	 * The sx prop for header.
	 *
	 * @default undefined
	 */
	sxHeader?: ThemeUICSSObject;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A collapsible panel with a clickable header. Control it with `open` and
 * `onToggle`, or let it keep its own state with `defaultOpen`.
 *
 * Enter or Space on the header toggles it. It also takes a header icon,
 * custom expand/collapse icons, and loading and disabled states.
 *
 * @example
 * <Accordion
 *   title="System Configuration"
 *   icon={<SettingsIcon />}
 *   defaultOpen={false}
 *   onToggle={(isOpen) => console.log('Accordion is', isOpen ? 'open' : 'closed')}
 * >
 *   <p>Configure your system settings here.</p>
 * </Accordion>
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
	(
		{
			id,
			className,
			title = '',
			icon,
			children = undefined,
			defaultOpen = false,
			open,
			disabled = false,
			loading = false,
			onToggle,
			onOpenChange,
			animated = true,
			expandIcon,
			collapseIcon,
			sxHeader,
			sx,
			...rest
		},
		ref,
	) => {
		const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);
		const isControlled = open !== undefined;
		const isOpen = open ?? internalIsOpen;
		const [maxHeight, setMaxHeight] = useState('0px');
		const contentRef = useRef<HTMLDivElement | null>(null);
		const generatedId = useId();
		const baseId = id ?? generatedId;
		const headerId = `${baseId}-header`;
		const contentId = `${baseId}-content`;

		const updateMaxHeight = useCallback(() => {
			if (contentRef.current) {
				setMaxHeight(`${contentRef.current.scrollHeight}px`);
			}
		}, []);

		useEffect(() => {
			updateMaxHeight();
			window.addEventListener('resize', updateMaxHeight);
			return () => {
				window.removeEventListener('resize', updateMaxHeight);
			};
		}, [updateMaxHeight, children, loading]);

		const toggleAccordion = () => {
			if (disabled || loading) return;

			const newIsOpen = !isOpen;
			if (!isControlled) {
				setInternalIsOpen(newIsOpen);
			}

			onToggle?.(newIsOpen);
			onOpenChange?.(newIsOpen);
		};

		const handleKeyDown = (e: React.KeyboardEvent) => {
			if (disabled || loading) return;

			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				toggleAccordion();
			}
		};

		const getToggleIcon = () => {
			if (loading) return '⧗';

			return isOpen ? (collapseIcon ?? '▼') : (expandIcon ?? '▶');
		};

		return (
			<Sc.AccordionWrapper
				ref={ref}
				id={id}
				sx={sx}
				data-state={isOpen ? 'open' : 'closed'}
				data-disabled={disabled ? '' : undefined}
				className={classNames('accordion-root', className, commonClassNames)}
				{...rest}
			>
				<Sc.AccordionHeader
					type="button"
					id={headerId}
					onClick={toggleAccordion}
					onKeyDown={handleKeyDown}
					$disabled={disabled}
					$loading={loading}
					sx={sxHeader}
					aria-expanded={isOpen}
					aria-controls={contentId}
					aria-disabled={disabled}
					disabled={disabled}
					className="accordion-header"
					tabIndex={disabled ? -1 : 0}
				>
					<Sc.AccordionHeaderContent>
						{icon && <Sc.AccordionIcon>{icon}</Sc.AccordionIcon>}
						<Sc.AccordionTitle>{title}</Sc.AccordionTitle>
					</Sc.AccordionHeaderContent>
					<Sc.AccordionToggleIcon $isOpen={isOpen} $loading={loading}>
						{getToggleIcon()}
					</Sc.AccordionToggleIcon>
				</Sc.AccordionHeader>
				<Sc.AccordionContent
					ref={contentRef}
					$isOpen={isOpen}
					$maxHeight={maxHeight}
					$animated={animated}
					role="region"
					aria-labelledby={headerId}
					aria-hidden={!isOpen}
					id={contentId}
					className="accordion-content"
				>
					<Sc.AccordionContentInner>
						{loading ? (
							<Sc.LoadingContent>
								<Sc.LoadingSpinner>⧗</Sc.LoadingSpinner>
								<span>Loading...</span>
							</Sc.LoadingContent>
						) : (
							children
						)}
					</Sc.AccordionContentInner>
				</Sc.AccordionContent>
			</Sc.AccordionWrapper>
		);
	},
);

Accordion.displayName = 'Accordion';
