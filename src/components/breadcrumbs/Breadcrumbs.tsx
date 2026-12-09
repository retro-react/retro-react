/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import React from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import {
	Breadcrumb,
	BreadcrumbActive,
	BreadcrumbAnchor,
	BreadcrumbIcon,
	BreadcrumbList,
	BreadcrumbSeparator,
	BreadcrumbsWrapper,
	CopyButton,
	TruncationIndicator,
} from './Breadcrumbs.styled';

export interface BreadcrumbItem {
	/**
	 * The text of the breadcrumb.
	 */
	text: string;
	/**
	 * The href of the breadcrumb. Without one the item only runs `onClick`.
	 *
	 * @default undefined
	 */
	href?: string;
	/**
	 * The onClick of the breadcrumb.
	 *
	 * @default undefined
	 */
	onClick?: (e: React.MouseEvent) => void;
	/**
	 * Is the breadcrumb active?
	 *
	 * @default false
	 */
	active?: boolean;
	/**
	 * Icon to display before the text (optional).
	 *
	 * @default undefined
	 */
	icon?: React.ReactNode;
	/**
	 * Whether this item should be disabled.
	 *
	 * @default false
	 */
	disabled?: boolean;
}

export interface BreadcrumbsProps extends Omit<
	React.HTMLAttributes<HTMLDivElement>,
	'onCopy'
> {
	/**
	 * The items of the breadcrumb.
	 *
	 * @default []
	 *
	 * @example
	 * <Breadcrumbs items={[{ text: 'Home', href: '/', icon: <FolderIcon /> }, { text: 'About', href: '/about', active: true }]} />
	 */
	items?: BreadcrumbItem[];
	/**
	 * Maximum number of visible items before truncation. With 3 or more, the
	 * first item, an ellipsis and the last items are shown.
	 *
	 * @default undefined
	 */
	maxItems?: number;
	/**
	 * Style of separator between breadcrumbs.
	 *
	 * @default 'arrow'
	 */
	separator?: 'arrow' | 'backslash' | 'dot' | 'pipe';
	/**
	 * Whether to show a copy path button.
	 *
	 * @default false
	 */
	showCopyButton?: boolean;
	/**
	 * Callback when path is copied.
	 *
	 * @default undefined
	 */
	onCopy?: (path: string) => void;
	/**
	 * Theme-ui styling properties
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Breadcrumbs show where the current page sits in a hierarchy.
 *
 * Items can have icons. `maxItems` truncates long paths, `separator` picks
 * the separator style, and `showCopyButton` adds a button that copies the path.
 *
 * @example
 * <Breadcrumbs
 *   items={[
 *     { text: 'Home', href: '/', icon: <FolderIcon /> },
 *     { text: 'Documents', href: '/docs', icon: <FolderIcon /> },
 *     { text: 'Projects', active: true, icon: <FolderIcon /> }
 *   ]}
 *   separator="arrow"
 *   showCopyButton
 *   maxItems={4}
 * />
 */
export const Breadcrumbs = forwardRef<HTMLDivElement, BreadcrumbsProps>(
	(
		{
			id,
			className,
			items = [],
			maxItems,
			separator = 'arrow',
			showCopyButton = false,
			onCopy,
			sx,
			...rest
		},
		ref,
	) => {
		const handleClick = (item: BreadcrumbItem) => (e: React.MouseEvent) => {
			if (item.disabled) {
				e.preventDefault();
				return;
			}

			if (!item.href || item.href === '') {
				e.preventDefault();
			}

			if (item.onClick) {
				item.onClick(e);
			}
		};

		const handleKeyDown =
			(item: BreadcrumbItem) => (e: React.KeyboardEvent) => {
				if (item.disabled) return;

				if (e.key === 'Enter' || e.key === ' ') {
					if (item.href) {
						return;
					}
					if (item.onClick) {
						e.preventDefault();
						item.onClick(e as unknown as React.MouseEvent<HTMLAnchorElement>);
					}
				}
			};

		const handleCopyPath = () => {
			const path = items.map((item) => item.text).join(' > ');
			if (!navigator.clipboard) return;
			navigator.clipboard.writeText(path).then(
				() => onCopy?.(path),
				() => undefined,
			);
		};

		const getDisplayItems = () => {
			if (!maxItems || items.length <= maxItems) {
				return items;
			}

			if (maxItems < 3) {
				return items.slice(-maxItems);
			}

			const firstItem = items[0];
			const lastItems = items.slice(-(maxItems - 2));

			return [firstItem, { text: '...', disabled: true }, ...lastItems];
		};

		const displayItems = getDisplayItems();
		const getSeparatorContent = (type: string) => {
			switch (type) {
				case 'arrow':
					return '>';
				case 'backslash':
					return '\\';
				case 'dot':
					return '•';
				case 'pipe':
					return '|';
				default:
					return '>';
			}
		};

		return (
			<BreadcrumbsWrapper
				ref={ref}
				id={id}
				sx={sx}
				className={classNames('breadcrumbs-root', className, commonClassNames)}
				role="navigation"
				aria-label="Breadcrumb navigation"
				{...rest}
			>
				<BreadcrumbList className="breadcrumbs-list">
					{displayItems.map((item, index) => (
						<Breadcrumb
							key={index}
							$active={item.active}
							$disabled={item.disabled}
							className="breadcrumb"
						>
							{item.text === '...' ? (
								<TruncationIndicator
									title={`${items.length - (maxItems ?? 0) + 1} items hidden`}
									aria-label={`${
										items.length - (maxItems ?? 0) + 1
									} items hidden`}
								>
									...
								</TruncationIndicator>
							) : item.active ? (
								<BreadcrumbActive
									className="breadcrumb-active"
									aria-current="page"
								>
									{item.icon && <BreadcrumbIcon>{item.icon}</BreadcrumbIcon>}
									{item.text || ''}
								</BreadcrumbActive>
							) : (
								<BreadcrumbAnchor
									href={item.href}
									$disabled={item.disabled}
									onClick={handleClick(item)}
									onKeyDown={handleKeyDown(item)}
									className="breadcrumb-anchor"
									tabIndex={item.disabled ? -1 : 0}
									aria-disabled={item.disabled || undefined}
									aria-label={`Navigate to ${item.text}`}
								>
									{item.icon && <BreadcrumbIcon>{item.icon}</BreadcrumbIcon>}
									{item.text || ''}
								</BreadcrumbAnchor>
							)}

							{index < displayItems.length - 1 && (
								<BreadcrumbSeparator $type={separator} aria-hidden="true">
									{getSeparatorContent(separator)}
								</BreadcrumbSeparator>
							)}
						</Breadcrumb>
					))}
				</BreadcrumbList>

				{showCopyButton && (
					<CopyButton
						onClick={handleCopyPath}
						title="Copy path to clipboard"
						aria-label="Copy breadcrumb path to clipboard"
						type="button"
					>
						Copy
					</CopyButton>
				)}
			</BreadcrumbsWrapper>
		);
	},
);

Breadcrumbs.displayName = 'Breadcrumbs';
