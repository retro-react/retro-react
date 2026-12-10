/** @jsxImportSource theme-ui */
import {
	forwardRef,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import { arrowIcon } from '../../assets/svg';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { ComponentColors } from '../../utils/getColorScheme';
import {
	PaginationButton,
	PaginationContainer,
	PaginationIcon,
	PaginationInfo,
	TableCell,
	TableContainer,
	TableHeader,
	TableHeaderCell,
	TableSortButton,
	TableWrapper,
	Tr,
} from './Table.styled';

export type TableCellValue = string | number | React.ReactElement;

export type TableColors = ComponentColors | 'greyscale';

export interface PaginationOptions {
	/**
	 * The number of items to display on each page.
	 *
	 * @default 10
	 */
	pageSize: number;
	/**
	 * The page shown first, starting at 1. Values past the last page show the
	 * last page.
	 *
	 * @default 1
	 */
	initialPage?: number;
}

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
	/**
	 * An array of strings that will be used as the table headers.
	 *
	 * @default []
	 */
	headers: string[];
	/**
	 * A two-dimensional array representing the content of the table. Each inner array represents a row, and each item within this array represents a
	 * cell within that row.
	 *
	 * @default []
	 */
	data: TableCellValue[][];
	/**
	 * The color of the table. Accepts library colors. If this is not provided, the `greyscale` color will be used.
	 *
	 * @default 'greyscale'
	 */
	color?: TableColors;
	/**
	 * A boolean that, if true, applies zebra-striping to the rows of the table.
	 *
	 * @default false
	 */
	striped?: boolean;
	/**
	 * A boolean that, if true, adds borders around the cells of the table.
	 *
	 * @default true
	 */
	bordered?: boolean;
	/**
	 * A function that is called when a user clicks on a row or presses Enter or Space on it. It can be used to provide more interactivity, such as
	 * navigating to a different page or opening a modal with more information about the clicked row. Rows are only focusable when this is set.
	 *
	 * @default undefined
	 */
	onRowClick?: (row: TableCellValue[]) => void;
	/**
	 * An array that specifies the width of each column. For instance, ['20%', '30%', '50%'] would give the first column a width of 20%, the second
	 * column a width of 30%, and the third column a width of 50%.
	 *
	 * @default undefined
	 */
	columnWidths?: string[];
	/**
	 * An array that specifies the alignment of each column. For instance, ['left', 'right', 'center'] would align the first column to the left, the
	 * second column to the right, and the third column to the center.
	 *
	 * @default 'left'
	 */
	columnAlign?:
		| 'left'
		| 'center'
		| 'right'
		| 'justify'
		| ('left' | 'center' | 'right' | 'justify')[];
	/**
	 * An object that specifies the pagination options for the table. If this is not provided, the default pagination options will be used.
	 *
	 * You need to pass in an object with the following properties: `pageSize` and `initialPage`.
	 *
	 * @default { pageSize: 10, initialPage: 1 }
	 */
	paginationOptions?: PaginationOptions;
	/**
	 * A boolean that, if true, will render the table with pagination. This will render a pagination component below the table that allows the user to
	 *  navigate between pages.
	 *
	 * @default false
	 */
	pagination?: boolean;
	/**
	 * The maximum height of the table. If the table exceeds this height, it will become scrollable. This is useful if you want to render a table with a
	 * large number of rows. This is not virtualized.
	 *
	 * While the rows overflow, the scrolling wrapper is a tab stop. When the
	 * table has an `aria-label` or `aria-labelledby`, the wrapper is also a
	 * region with the same name.
	 *
	 * @default undefined
	 */
	maxHeight?: string;
	/**
	 * Enable sorting on the table. This will render a sort icon on the table header. Clicking on the header will sort the table by that column.
	 *
	 * @default false
	 */
	sortable?: boolean;
	/**
	 * Builds the text shown between the pagination buttons. Use it to translate the label.
	 *
	 * @default (page, totalPages) => `Page ${page} of ${totalPages}`
	 */
	paginationLabel?: (page: number, totalPages: number) => string;
	/**
	 * Theme UI styles for the `table` element.
	 *
	 * @default undefined
	 */
	sx?: ThemeUICSSObject;
}

/**
 * A table component that can be used to display data in a tabular format. It supports pagination, zebra-striping, and row click events.
 *
 * Server-side pagination is currently not supported. If you need to use server-side pagination, you should use a different table component.
 *
 *
 * @example
 * <Table
 * 	headers={['Name', 'Age', 'City']}
 * 	data={[
 * 		['John', '30', 'New York'],
 * 		['Jane', '25', 'London'],
 * 		['Jack', '20', 'Paris'],
 * ]}
 * 	columnWidths={['20%', '30%', '50%']}
 * 	columnAlign={['left', 'center', 'right']}
 * />
 */
export const Table = forwardRef<HTMLTableElement, TableProps>(
	(
		{
			id,
			className,
			columnWidths,
			columnAlign = 'left',
			color = 'greyscale',
			sortable = false,
			headers = [],
			data = [],
			striped = false,
			bordered = true,
			paginationOptions = { pageSize: 10, initialPage: 1 },
			maxHeight,
			pagination = false,
			onRowClick,
			paginationLabel,
			sx,
			...rest
		},
		ref,
	) => {
		const isRowClickEnabled = !!onRowClick;
		const [sortConfig, setSortConfig] = useState<{
			key: number;
			direction: 'ascending' | 'descending';
		} | null>(null);

		const [currentPage, setCurrentPage] = useState(
			paginationOptions ? paginationOptions.initialPage || 1 : 1,
		);
		const pageSize = paginationOptions
			? Math.max(1, paginationOptions.pageSize)
			: data.length || 1;
		const totalPages = pagination
			? Math.max(1, Math.ceil(data.length / pageSize))
			: 1;

		const page = Math.min(Math.max(1, currentPage), totalPages);
		// Keeps the stored page in range, so growing the data again does not
		// jump back to a page the user had left behind.
		useEffect(() => {
			if (page !== currentPage) setCurrentPage(page);
		}, [page, currentPage]);

		const sortedData = useMemo(() => {
			const sorted = [...data];

			if (sortConfig !== null) {
				const compareCells = (a: TableCellValue, b: TableCellValue): number => {
					const isPrimitive = (v: TableCellValue): v is string | number =>
						typeof v === 'string' || typeof v === 'number';

					if (typeof a === 'number' && typeof b === 'number') {
						return a - b;
					}

					const aStr = isPrimitive(a) ? String(a) : '';
					const bStr = isPrimitive(b) ? String(b) : '';
					return aStr.localeCompare(bStr);
				};

				sorted.sort((a, b) => {
					const result = compareCells(a[sortConfig.key], b[sortConfig.key]);
					return sortConfig.direction === 'ascending' ? result : -result;
				});
			}

			return sorted;
		}, [sortConfig, data]);

		const handleSort = useCallback(
			(index: number) => {
				if (!sortable) return;
				let direction = 'ascending' as 'ascending' | 'descending';
				if (
					sortConfig &&
					sortConfig.key === index &&
					sortConfig.direction === 'ascending'
				) {
					direction = 'descending' as 'ascending' | 'descending';
				}
				setSortConfig({ key: index, direction });
			},
			[sortable, sortConfig],
		);

		const paginatedData = useMemo(() => {
			return pagination
				? sortedData.slice((page - 1) * pageSize, page * pageSize)
				: sortedData;
		}, [pagination, pageSize, page, sortedData]);

		// A wrapper that scrolls gets a tab stop, so keyboard users can scroll it.
		const wrapperRef = useRef<HTMLDivElement>(null);
		const [overflows, setOverflows] = useState(false);
		useEffect(() => {
			const wrapper = wrapperRef.current;
			if (!maxHeight || !wrapper) {
				setOverflows(false);
				return;
			}
			const measure = () =>
				setOverflows(
					wrapper.scrollHeight > wrapper.clientHeight ||
						wrapper.scrollWidth > wrapper.clientWidth,
				);
			measure();
			if (typeof ResizeObserver === 'undefined') return;
			const observer = new ResizeObserver(measure);
			observer.observe(wrapper);
			if (wrapper.firstElementChild)
				observer.observe(wrapper.firstElementChild);
			return () => observer.disconnect();
		}, [maxHeight]);
		const tableLabel = rest['aria-label'];
		const tableLabelledBy = rest['aria-labelledby'];
		const named = !!(tableLabel || tableLabelledBy);

		const handleRowKeyDown = (
			event: React.KeyboardEvent<HTMLTableRowElement>,
			row: TableCellValue[],
		) => {
			// Keys pressed inside a cell's own control belong to that control.
			if (event.target !== event.currentTarget) return;
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				onRowClick?.(row);
			}
		};

		return (
			<>
				<TableWrapper
					ref={wrapperRef}
					$maxHeight={maxHeight}
					className="table-wrapper"
					tabIndex={overflows ? 0 : undefined}
					// A named region when the table has a name to reuse.
					role={overflows && named ? 'region' : undefined}
					aria-label={overflows && named ? tableLabel : undefined}
					aria-labelledby={overflows && named ? tableLabelledBy : undefined}
				>
					<TableContainer
						$color={color}
						$bordered={bordered}
						$maxHeight={maxHeight}
						className={classNames('table-root', className, commonClassNames)}
						ref={ref}
						id={id}
						sx={sx}
						{...rest}
					>
						<TableHeader className="retro-table-header">
							<Tr $color={color}>
								{headers.map((header, index) => (
									<TableHeaderCell
										className="retro-table-header-cell"
										$color={color}
										$sortable={sortable}
										onClick={() => handleSort(index)}
										sortDirection={
											index === sortConfig?.key
												? sortConfig?.direction
												: undefined
										}
										aria-sort={
											!sortable
												? undefined
												: index === sortConfig?.key
													? sortConfig.direction
													: 'none'
										}
										width={
											columnWidths && Array.isArray(columnWidths)
												? columnWidths[index]
												: undefined
										}
										align={
											Array.isArray(columnAlign)
												? columnAlign[index]
												: columnAlign
										}
										key={`retro-header-${index}`}
									>
										{sortable ? (
											// The click bubbles to the header cell, which sorts.
											<TableSortButton type="button">{header}</TableSortButton>
										) : (
											header
										)}
									</TableHeaderCell>
								))}
							</Tr>
						</TableHeader>
						<tbody>
							{paginatedData.map((row, i) => (
								<Tr
									className="retro-table-row"
									$color={color}
									key={`retro-row-${i}`}
									$striped={striped}
									$isRowClickEnabled={isRowClickEnabled}
									onClick={() => onRowClick?.(row)}
									tabIndex={isRowClickEnabled ? 0 : undefined}
									onKeyDown={
										isRowClickEnabled
											? (event) => handleRowKeyDown(event, row)
											: undefined
									}
									sx={{ cursor: isRowClickEnabled ? 'pointer' : 'inherit' }}
								>
									{row.map((cell, cellIndex) => (
										<TableCell
											className="retro-table-cell"
											width={
												columnWidths && Array.isArray(columnWidths)
													? columnWidths[cellIndex]
													: undefined
											}
											align={
												Array.isArray(columnAlign)
													? columnAlign[cellIndex]
													: columnAlign
											}
											key={`retro-cell-${i}-${cellIndex}`}
										>
											{cell}
										</TableCell>
									))}
								</Tr>
							))}
						</tbody>
					</TableContainer>
				</TableWrapper>
				{pagination && (
					<PaginationContainer
						$bordered={bordered}
						className={classNames('table-pagination', commonClassNames)}
					>
						<PaginationButton
							type="button"
							disabled={page === 1}
							onClick={() => setCurrentPage(page - 1)}
							className="retro-pagination-button"
						>
							<PaginationIcon
								$disabled={page === 1}
								className="retro-pagination-arrow retro-arrow-left"
								alt="Previous page"
								src={arrowIcon}
							/>
						</PaginationButton>
						<PaginationInfo>
							{paginationLabel
								? paginationLabel(page, totalPages)
								: `Page ${page} of ${totalPages}`}
						</PaginationInfo>
						<PaginationButton
							type="button"
							disabled={page >= totalPages}
							onClick={() => setCurrentPage(page + 1)}
							className="retro-pagination-button"
						>
							<PaginationIcon
								$disabled={page >= totalPages}
								className="retro-pagination-arrow retro-arrow-right"
								alt="Next page"
								src={arrowIcon}
							/>
						</PaginationButton>
					</PaginationContainer>
				)}
			</>
		);
	},
);

Table.displayName = 'Table';
