import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton, sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { classicScrollbars } from '../../constants/scrollbars';
import { focusVisible, selectedHighlight } from '../../constants/states';
import { SYS } from '../../constants/system';
import { glyph } from '../../themes/glyphs';
import getColorScheme from '../../utils/getColorScheme';
import { tint } from '../../utils/mixColor';
import { TableColors } from './Table';

const svg = (path: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' shape-rendering='crispEdges'><path d='${path}'/></svg>`,
	)}")`;

const SORT_ARROWS = {
	ascending: glyph(
		'sort-ascending',
		svg('M3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM0 5h8v1H0z'),
	),
	descending: glyph(
		'sort-descending',
		svg('M0 2h8v1H0zM1 3h6v1H1zM2 4h4v1H2zM3 5h2v1H3z'),
	),
};

const GRID_LINE = SYS.buttonFace;
// Half way between a face and a window: #dfdfdf in Windows Standard.
const STRIPE = `color-mix(in srgb, ${SYS.buttonFace} 51%, ${SYS.window})`;

export const TableWrapper = styled.div<{ $maxHeight?: string }>`
	box-sizing: border-box;
	${sunken}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background-color: ${SYS.window};
	color: ${SYS.windowText};
	${classicScrollbars}
	${focusVisible(-2)}
	${({ $maxHeight }) =>
		$maxHeight &&
		`
			max-height: ${$maxHeight};
			overflow: auto;

			& .retro-table-header {
				position: sticky;
				top: 0;
			}
	`}
`;

export const TableContainer = styled.table<{
	$bordered?: boolean;
	$maxHeight?: string;
	$color: TableColors;
}>`
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 15px;
	color: ${SYS.windowText};
	width: 100%;
	border-collapse: separate;
	border-spacing: 0;
	cursor: default;

	${({ $bordered, $color }) =>
		$bordered &&
		`
		& td {
			border-right: 1px solid ${
				$color === 'greyscale' ? GRID_LINE : tint(getColorScheme($color), 15)
			};
			border-bottom: 1px solid ${
				$color === 'greyscale' ? GRID_LINE : tint(getColorScheme($color), 15)
			};
		}

		& td:last-of-type {
			border-right: 0;
		}
	`}
`;

export const TableHeader = styled.thead`
	box-sizing: border-box;
`;

export const TableHeaderCell = styled.th<{
	width?: string;
	align?: string;
	sortDirection?: 'ascending' | 'descending';
	$sortable?: boolean;
	$color: TableColors;
}>`
	box-sizing: border-box;
	${raisedButton}
	background-color: ${SYS.buttonFace};
	color: ${SYS.buttonText};
	font-weight: normal;
	height: 18px;
	padding: 0 5px;
	white-space: nowrap;
	width: ${(props) => props.width || 'auto'};
	text-align: ${(props) => props.align || 'left'};
	z-index: 2;

	${({ $sortable, sortDirection }) =>
		$sortable &&
		`
		&:active {
			border-color: ${SYS.buttonDkShadow} ${SYS.buttonHighlight} ${SYS.buttonHighlight} ${SYS.buttonDkShadow};
			box-shadow: inset 1px 1px 0 ${SYS.buttonShadow}, inset -1px -1px 0 ${SYS.buttonLight};
			padding: 1px 4px 0 6px;
		}

		${
			sortDirection
				? `&:after {
			content: '';
			display: inline-block;
			width: 8px;
			height: 8px;
			margin-left: 6px;
			background: ${SORT_ARROWS[sortDirection]} no-repeat center;
		}`
				: ''
		}
	`}
`;

export const TableSortButton = styled.button`
	appearance: none;
	background: none;
	border: 0;
	padding: 0;
	margin: 0;
	font: inherit;
	color: inherit;
	text-align: inherit;
	cursor: inherit;
	${focusVisible(2)}
`;

export const TableCell = styled.td<{ width?: string; align?: string }>`
	padding: 1px 6px;
	width: ${(props) => props.width || 'auto'};
	text-align: ${(props) => props.align || 'left'};
`;

export const Tr = styled.tr<{
	$striped?: boolean;
	$isRowClickEnabled?: boolean;
	$color: TableColors;
}>`
	${({ $striped, $color }) =>
		$striped &&
		`
		&:nth-of-type(even) {
			background-color: ${
				$color === 'greyscale'
					? STRIPE
					: $color === 'warn'
						? tint(getColorScheme($color), 30)
						: tint(getColorScheme($color), 55)
			};
		}
	`}

	/* Rows do not change colour on hover. A clickable row shows the focus
	   rectangle and takes the selection colours while it is pressed. */
	${({ $isRowClickEnabled }) =>
		$isRowClickEnabled &&
		css`
			&:active,
			&:active td {
				${selectedHighlight}
			}
			${focusVisible(-1)}
		`}
`;

export const PaginationContainer = styled.div<{ $bordered?: boolean }>`
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	color: ${SYS.buttonText};
	display: flex;
	justify-content: end;
	align-items: center;
	padding: 6px 0 0;
`;

export const PaginationButton = styled.button`
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 23px;
	height: 23px;
	margin: 0;
	padding: 0;
	color: ${SYS.buttonText};
	background-color: ${SYS.buttonFace};
	${raisedButton}
	${focusVisible(-4)}

	&:active:not(:disabled) {
		${pressed}
		padding: 1px 0 0 1px;
	}
`;

export const PaginationIcon = styled.img<{
	$disabled?: boolean;
}>`
	width: 16px;
	height: 16px;

	&.retro-arrow-left {
		transform: rotate(180deg);
	}

	${({ $disabled }) =>
		$disabled &&
		`
		opacity: 0.4;
	`}
`;

export const PaginationInfo = styled.span({
	margin: '0 8px',
	fontSize: FONT_SIZES.NORMAL,
});
