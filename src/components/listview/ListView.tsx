/** @jsxImportSource theme-ui */
import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './ListView.styled';

export type ListViewMode = 'icons' | 'list' | 'details';
export type ListViewSelectionMode = 'single' | 'multiple';
export type ListViewSortDirection = 'ascending' | 'descending';

export interface ListViewItem {
	/** Unique id, used for selection. */
	id: string;
	/** Name of the item. */
	label: React.ReactNode;
	/** Icon: drawn at 32px in icons view and at 16px in the other views. */
	icon?: React.ReactNode;
	/** Values for the details view, keyed by column `key`. */
	values?: Record<string, React.ReactNode>;
}

export interface ListViewColumn {
	/** Key into each item's `values`. Also passed to `onSort`. */
	key: string;
	/** Header text. */
	label: React.ReactNode;
	/** Any CSS grid track size. Numbers are pixels. */
	width?: number | string;
	/** Set to false to keep this header from sorting when `onSort` is given. */
	sortable?: boolean;
}

export interface ListViewProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The items to show.
	 */
	items: ListViewItem[];
	/**
	 * Layout of the items.
	 * - icons: large icons in a wrapping grid
	 * - list: small icons in columns
	 * - details: one row per item with column headers
	 *
	 * @default 'icons'
	 */
	view?: ListViewMode;
	/**
	 * Columns of the details view. The first column always shows the item's
	 * icon and label, the others show `item.values[column.key]`.
	 *
	 * @default []
	 */
	columns?: ListViewColumn[];
	/**
	 * Whether one or several items can be selected.
	 *
	 * @default 'single'
	 */
	selectionMode?: ListViewSelectionMode;
	/**
	 * Controlled selection.
	 *
	 * @default undefined
	 */
	selectedIds?: string[];
	/**
	 * Initial selection when uncontrolled.
	 *
	 * @default []
	 */
	defaultSelectedIds?: string[];
	/**
	 * Fires with the selected ids, in item order.
	 *
	 * @default undefined
	 */
	onSelectionChange?: (selectedIds: string[]) => void;
	/**
	 * Fires on double click and on Enter.
	 *
	 * @default undefined
	 */
	onOpen?: (item: ListViewItem) => void;
	/**
	 * Fires with the column key when a header is clicked. Headers are only
	 * buttons when this is set. Sorting the items is up to the consumer.
	 *
	 * @default undefined
	 */
	onSort?: (key: string) => void;
	/**
	 * Key of the column the items are sorted by. Shows the sort arrow.
	 *
	 * @default undefined
	 */
	sortKey?: string;
	/**
	 * Direction of the current sort.
	 *
	 * @default 'ascending'
	 */
	sortDirection?: ListViewSortDirection;
	/**
	 * Fires when the user asks for the context menu of an item: right click,
	 * Shift+F10 or the ContextMenu key. The item is selected first; an item
	 * that is already part of a multiple selection keeps that selection, and
	 * a right click on the empty background clears it. Without this callback
	 * a right click leaves the selection alone. The event is not cancelled,
	 * so a `ContextMenu` around the list still opens.
	 *
	 * @default undefined
	 */
	onItemContextMenu?: (
		item: ListViewItem,
		event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>,
	) => void;
	/**
	 * Theme UI style object. Applied after the component's own styles.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

const NO_COLUMNS: ListViewColumn[] = [];
const NO_IDS: string[] = [];

/**
 * An Explorer style list of items with icons, list and details views. It is a
 * listbox in icons and list view and a grid in details view. Give it an
 * `aria-label`.
 *
 * @example
 * <ListView
 * 	aria-label="Files"
 * 	view="details"
 * 	items={[{ id: 'a', label: 'readme.txt', values: { size: '2 KB' } }]}
 * 	columns={[{ key: 'name', label: 'Name' }, { key: 'size', label: 'Size' }]}
 * 	onOpen={(item) => open(item.id)}
 * />
 */
export const ListView = forwardRef<HTMLDivElement, ListViewProps>(
	(
		{
			className,
			items,
			view = 'icons',
			columns = NO_COLUMNS,
			selectionMode = 'single',
			selectedIds,
			defaultSelectedIds = NO_IDS,
			onSelectionChange,
			onOpen,
			onSort,
			sortKey,
			sortDirection = 'ascending',
			onItemContextMenu,
			sx,
			onKeyDown,
			onContextMenu,
			...rest
		},
		ref,
	) => {
		const baseId = useId();
		const bodyRef = useRef<HTMLDivElement>(null);

		const [internalSelected, setInternalSelected] =
			useState(defaultSelectedIds);
		const selected = selectedIds ?? internalSelected;

		const [activeId, setActiveId] = useState<string | undefined>(selected[0]);
		// Start of a Shift range.
		const anchorIdRef = useRef<string | undefined>(selected[0]);

		const isMultiple = selectionMode === 'multiple';
		const isDetails = view === 'details';
		const foundIndex = items.findIndex((item) => item.id === activeId);
		const activeIndex = foundIndex < 0 ? 0 : foundIndex;
		const itemDomId = (index: number) => `${baseId}-item-${index}`;

		const hasMounted = useRef(false);
		useEffect(() => {
			// Not on mount: scrollIntoView would also scroll the page to the list.
			if (!hasMounted.current) {
				hasMounted.current = true;
				return;
			}
			// Optional call: jsdom does not implement scrollIntoView.
			bodyRef.current
				?.querySelector('[data-active]')
				?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
		}, [activeId]);

		const commit = (ids: string[]) => {
			// Keeps the result in item order whatever order it was picked in.
			const next = items
				.filter((item) => ids.includes(item.id))
				.map((item) => item.id);
			if (selectedIds === undefined) setInternalSelected(next);
			onSelectionChange?.(next);
		};

		const rangeTo = (index: number) => {
			const anchorIndex = Math.max(
				0,
				items.findIndex((item) => item.id === anchorIdRef.current),
			);
			return items
				.slice(Math.min(anchorIndex, index), Math.max(anchorIndex, index) + 1)
				.map((item) => item.id);
		};

		const toggle = (id: string) =>
			commit(
				selected.includes(id)
					? selected.filter((other) => other !== id)
					: [...selected, id],
			);

		const moveTo = (index: number, mode: 'replace' | 'range' | 'keep') => {
			const item = items[index];
			if (!item) return;
			setActiveId(item.id);
			if (mode === 'range') {
				commit(rangeTo(index));
				return;
			}
			anchorIdRef.current = item.id;
			if (mode === 'replace') commit([item.id]);
		};

		// Items per visual row, read from the layout of the wrapping icon grid.
		const getRowLength = () => {
			const elements = Array.from(
				bodyRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [],
			);
			const firstTop = elements[0]?.offsetTop;
			const wrapAt = elements.findIndex(
				(element) => element.offsetTop !== firstTop,
			);
			return wrapAt < 0 ? elements.length : wrapAt;
		};

		// Windows keeps a multiple selection when the menu is asked for on one
		// of its items, and selects the item alone otherwise.
		const selectForMenu = (index: number) => {
			const item = items[index];
			if (selected.includes(item.id)) {
				setActiveId(item.id);
			} else {
				moveTo(index, 'replace');
			}
			return item;
		};

		const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
			onContextMenu?.(event);
			// Without a callback a right click leaves the selection alone.
			if (event.defaultPrevented || !onItemContextMenu) return;
			const element = (event.target as HTMLElement).closest('.listview-item');
			if (!element || !bodyRef.current?.contains(element)) {
				// Like a click, a right click on the empty background clears the
				// selection.
				if (event.target === bodyRef.current && selected.length > 0) {
					commit([]);
				}
				return;
			}
			const index = Array.from(
				bodyRef.current.querySelectorAll('.listview-item'),
			).indexOf(element);
			if (index < 0) return;
			const item = selectForMenu(index);
			onItemContextMenu(item, event);
		};

		const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
			onKeyDown?.(event);
			// Keys pressed on a header button belong to that button.
			if (event.defaultPrevented || event.target !== event.currentTarget) {
				return;
			}
			if (items.length === 0) return;

			if (
				onItemContextMenu &&
				(event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey))
			) {
				const item = selectForMenu(activeIndex);
				onItemContextMenu(item, event);
				return;
			}

			const modifier = event.ctrlKey || event.metaKey;
			const last = items.length - 1;
			const isIcons = view === 'icons';
			let nextIndex: number | undefined;

			switch (event.key) {
				case 'ArrowDown':
					nextIndex = activeIndex + (isIcons ? getRowLength() : 1);
					break;
				case 'ArrowUp':
					nextIndex = activeIndex - (isIcons ? getRowLength() : 1);
					break;
				case 'ArrowRight':
					if (isIcons) nextIndex = activeIndex + 1;
					break;
				case 'ArrowLeft':
					if (isIcons) nextIndex = activeIndex - 1;
					break;
				case 'Home':
					nextIndex = 0;
					break;
				case 'End':
					nextIndex = last;
					break;
				case ' ':
					event.preventDefault();
					if (isMultiple && modifier) toggle(items[activeIndex].id);
					else moveTo(activeIndex, 'replace');
					return;
				case 'Enter':
					event.preventDefault();
					onOpen?.(items[activeIndex]);
					return;
				case 'a':
					if (isMultiple && modifier) {
						event.preventDefault();
						commit(items.map((item) => item.id));
					}
					return;
			}

			if (nextIndex === undefined) return;
			event.preventDefault();
			if (nextIndex < 0 || nextIndex > last) return;
			if (isMultiple && event.shiftKey) moveTo(nextIndex, 'range');
			else if (isMultiple && modifier) moveTo(nextIndex, 'keep');
			else moveTo(nextIndex, 'replace');
		};

		const handleItemClick = (event: React.MouseEvent, index: number) => {
			const item = items[index];
			if (isMultiple && event.shiftKey) {
				moveTo(index, 'range');
			} else if (isMultiple && (event.ctrlKey || event.metaKey)) {
				moveTo(index, 'keep');
				toggle(item.id);
			} else {
				moveTo(index, 'replace');
			}
		};

		const gridTemplateColumns = columns
			.map(({ width }, index) =>
				typeof width === 'number'
					? `${width}px`
					: (width ??
						(index === 0 ? 'minmax(120px, 2fr)' : 'minmax(80px, 1fr)')),
			)
			.join(' ');

		const renderLabel = (item: ListViewItem) => (
			<>
				{item.icon !== undefined && (
					<Sc.ItemIcon
						$large={view === 'icons'}
						className="listview-icon"
						aria-hidden="true"
					>
						{item.icon}
					</Sc.ItemIcon>
				)}
				<Sc.ItemLabel $wrap={view === 'icons'} className="listview-label">
					{item.label}
				</Sc.ItemLabel>
			</>
		);

		return (
			<Sc.ListView
				ref={ref}
				sx={sx}
				role={isDetails ? 'grid' : 'listbox'}
				tabIndex={0}
				aria-multiselectable={isMultiple || undefined}
				aria-activedescendant={
					items.length > 0 ? itemDomId(activeIndex) : undefined
				}
				data-view={view}
				className={classNames('listview-root', className, commonClassNames)}
				{...rest}
				onKeyDown={handleKeyDown}
				onContextMenu={handleContextMenu}
			>
				{isDetails && (
					<Sc.Header role="rowgroup" className="listview-header">
						<Sc.Row role="row" style={{ gridTemplateColumns }}>
							{columns.map((column) => {
								const isSorted = column.key === sortKey;
								const content = (
									<>
										{column.label}
										{isSorted && (
											<Sc.SortArrow
												width="8"
												height="8"
												viewBox="0 0 8 8"
												shapeRendering="crispEdges"
												aria-hidden="true"
											>
												<path
													fill="currentColor"
													d={
														sortDirection === 'ascending'
															? 'M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z'
															: 'M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z'
													}
												/>
											</Sc.SortArrow>
										)}
									</>
								);
								return (
									<div
										key={column.key}
										role="columnheader"
										aria-sort={isSorted ? sortDirection : undefined}
									>
										{onSort && column.sortable !== false ? (
											<Sc.HeaderButton
												type="button"
												className="listview-header-button"
												onClick={() => onSort(column.key)}
											>
												{content}
											</Sc.HeaderButton>
										) : (
											<Sc.HeaderLabel>{content}</Sc.HeaderLabel>
										)}
									</div>
								);
							})}
						</Sc.Row>
					</Sc.Header>
				)}
				<Sc.Body
					ref={bodyRef}
					$view={view}
					role={isDetails ? 'rowgroup' : 'presentation'}
					className="listview-body"
					onClick={(event) => {
						// A click on the empty background clears the selection.
						if (event.target === event.currentTarget && selected.length > 0) {
							commit([]);
						}
					}}
				>
					{items.map((item, index) => {
						const itemProps = {
							id: itemDomId(index),
							'aria-selected': selected.includes(item.id),
							'data-active': index === activeIndex ? '' : undefined,
							className: 'listview-item',
							onClick: (event: React.MouseEvent) =>
								handleItemClick(event, index),
							onDoubleClick: () => onOpen?.(item),
						};
						return isDetails ? (
							<Sc.Row
								key={item.id}
								role="row"
								style={{ gridTemplateColumns }}
								{...itemProps}
							>
								{columns.map((column, columnIndex) =>
									columnIndex === 0 ? (
										<Sc.Item key={column.key} role="gridcell" $view={view}>
											{renderLabel(item)}
										</Sc.Item>
									) : (
										<Sc.Cell key={column.key} role="gridcell">
											{item.values?.[column.key]}
										</Sc.Cell>
									),
								)}
							</Sc.Row>
						) : (
							<Sc.Item key={item.id} role="option" $view={view} {...itemProps}>
								{renderLabel(item)}
							</Sc.Item>
						);
					})}
				</Sc.Body>
			</Sc.ListView>
		);
	},
);

ListView.displayName = 'ListView';
