import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton, sunken } from '../../constants/bevels';
import { BLACK, WHITE, WIN31_BUTTON_FACE } from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { classicScrollbars } from '../../constants/scrollbars';
import { focusVisible, selectedHighlight } from '../../constants/states';
import type { ListViewMode } from './ListView';

export const ListView = styled.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	${sunken}
	/* Keeps the content off the inner line of the edge */
	padding: 1px;
	background: ${WHITE};
	color: ${BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1.2;
	overflow: auto;
	${classicScrollbars}
	cursor: default;
	user-select: none;

	&:focus {
		outline: none;
	}

	/* The focus rectangle belongs to the active item, as in Explorer, so the
	   shared focusVisible() helper is not used on the root. */
	&:focus-visible [data-active] .listview-label {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}

	[aria-selected='true'] .listview-label {
		${selectedHighlight}
	}
`;

export const Header = styled.div`
	position: sticky;
	top: 0;
	z-index: 1;
	flex-shrink: 0;
`;

export const Row = styled.div`
	display: grid;
	align-items: center;
`;

const headerCell = css`
	display: flex;
	align-items: center;
	gap: 6px;
	box-sizing: border-box;
	width: 100%;
	height: 18px;
	margin: 0;
	padding: 0 5px;
	${raisedButton}
	background: ${WIN31_BUTTON_FACE};
	color: ${BLACK};
	font: inherit;
	text-align: left;
	white-space: nowrap;
	overflow: hidden;
`;

export const HeaderLabel = styled.div`
	${headerCell}
`;

export const HeaderButton = styled.button`
	${headerCell}
	cursor: pointer;

	${focusVisible(-3)}

	&:active {
		${pressed}
		padding: 1px 4px 0 6px;
	}
`;

export const Body = styled.div<{ $view: ListViewMode }>`
	flex: 1;
	min-height: 0;
	box-sizing: border-box;
	padding: 2px;

	${({ $view }) =>
		$view === 'icons' &&
		css`
			display: flex;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 12px 4px;
			padding: 8px;
		`}

	${({ $view }) =>
		$view === 'list' &&
		css`
			display: flex;
			flex-direction: column;
			flex-wrap: wrap;
			align-content: flex-start;
			gap: 0 16px;
		`}
`;

export const Item = styled.div<{ $view: ListViewMode }>`
	display: flex;
	align-items: center;
	gap: 4px;
	box-sizing: border-box;
	min-width: 0;
	padding: 1px;

	${({ $view }) =>
		$view === 'icons' &&
		css`
			flex-direction: column;
			width: 76px;
			text-align: center;
		`}
`;

export const ItemIcon = styled.span<{ $large: boolean }>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	width: ${({ $large }) => ($large ? 32 : 16)}px;
	height: ${({ $large }) => ($large ? 32 : 16)}px;
`;

export const ItemLabel = styled.span<{ $wrap: boolean }>`
	min-width: 0;
	max-width: 100%;
	padding: 1px 3px;

	${({ $wrap }) =>
		$wrap
			? css`
					overflow-wrap: break-word;
				`
			: css`
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				`}
`;

export const Cell = styled.div`
	min-width: 0;
	padding: 1px 6px;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
`;

export const SortArrow = styled.svg`
	flex-shrink: 0;
`;
