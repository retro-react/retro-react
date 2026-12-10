import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { classicScrollbars } from '../../constants/scrollbars';
import { selectedHighlight } from '../../constants/states';
import { SYS } from '../../constants/system';

export type TreeVariant = 'default' | 'file-manager' | 'explorer';

// Width of one indent level and of the column that holds the expand box.
const INDENT = 19;
// Row height. Even, so the dotted lines of neighbouring rows stay in step.
const ROW = 16;
// Centre of the expand box inside its column.
const LINE_X = 9;
const LINE_Y = 8;

const dots = (direction: 'bottom' | 'right') =>
	`repeating-linear-gradient(to ${direction}, ${SYS.buttonShadow} 0 1px, transparent 1px 2px)`;

// Dotted connector lines: a vertical one down the column of each node and a
// horizontal one from it to the node's icon.
const connectors = css`
	.tree-node::before,
	.tree-node::after {
		content: '';
		position: absolute;
		pointer-events: none;
	}

	.tree-node::before {
		top: 0;
		bottom: 0;
		left: ${LINE_X}px;
		width: 1px;
		background: ${dots('bottom')};
	}

	.tree-node:last-of-type::before {
		bottom: auto;
		height: ${LINE_Y + 1}px;
	}

	.tree-node::after {
		top: ${LINE_Y}px;
		left: ${LINE_X + 1}px;
		width: ${INDENT - LINE_X - 1}px;
		height: 1px;
		background: ${dots('right')} 1px 0;
	}

	/* The line starts at the first root node instead of above it */
	> .tree-node:first-of-type::before {
		top: ${LINE_Y}px;
	}

	> .tree-node:first-of-type:last-of-type::before {
		display: none;
	}
`;

export const NodeIcon = styled.span`
	display: inline-flex;
	flex-shrink: 0;
	width: 16px;
	height: 16px;
	margin-right: 2px;
`;

export const TreeContainer = styled.section<{
	$variant: TreeVariant;
}>`
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	background: ${({ $variant }) =>
		$variant === 'explorer' ? SYS.buttonFace : SYS.window};
	color: ${({ $variant }) => ($variant === 'explorer' ? SYS.buttonText : SYS.windowText)};

	${sunken}

	box-sizing: border-box;
	padding: 2px;
	overflow: auto;
	min-height: 200px;
	cursor: default;

	${classicScrollbars}

	${({ $variant }) => $variant !== 'file-manager' && connectors}
`;

export const TreeNodeContainer = styled.section<{
	$collapsed: boolean;
	$variant: TreeVariant;
}>`
	position: relative;
	font-size: ${FONT_SIZES.NORMAL};
	box-sizing: border-box;
	background: transparent;
	color: inherit;
	border: none;
	padding: 0;
	margin: 0;

	/* The focus rectangle goes around the node's own label, not its subtree */
	&:focus {
		outline: none;
	}

	&:focus-visible > .tree-node-label > .tree-node-text {
		outline: 1px dotted currentColor;
		outline-offset: -1px;
	}
`;

export const NodeLabel = styled.div<{
	$collapsible: boolean;
	$variant: TreeVariant;
	$selected?: boolean;
}>`
	user-select: none;
	font-weight: normal;
	position: relative;
	font-size: ${FONT_SIZES.NORMAL};
	font-family: ${SYSTEM_FONT};
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
	min-height: ${ROW}px;
	white-space: nowrap;
`;

// The text of a node. Selection is drawn on it alone, as in Explorer.
export const NodeText = styled.span<{ $selected?: boolean }>`
	padding: 1px 2px;
	line-height: 14px;

	${({ $selected }) => $selected && selectedHighlight}
`;

export const NodeContent = styled.div`
	margin-left: ${INDENT + 18}px;
	padding: 2px;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 1.2;
`;

export const TreeNodeWrapper = styled.div<{
	$expanded: boolean;
}>`
	display: ${({ $expanded }) => ($expanded ? 'block' : 'none')};
	margin-left: ${INDENT}px;
`;

export const NodeContainer = styled.div``;

export const ChildrenContainer = styled.div``;

// Empty column in front of a node without children, so icons line up.
export const ExpandSpacer = styled.span`
	flex-shrink: 0;
	width: ${INDENT}px;
`;

// The 9px box with a plus or minus. Its character is kept for assistive
// technology and tests, and the sign itself is drawn with two 1px lines.
export const ExpandIcon = styled.span<{
	$variant: TreeVariant;
	$collapsed: boolean;
}>`
	position: relative;
	z-index: 1;
	flex-shrink: 0;
	box-sizing: border-box;
	width: 9px;
	height: 9px;
	margin: 0 ${INDENT - LINE_X - 5}px 0 ${LINE_X - 4}px;
	border: 1px solid ${SYS.buttonShadow};
	background-color: ${SYS.window};
	background-image: linear-gradient(${SYS.windowText}, ${SYS.windowText})
		${({ $collapsed }) =>
			$collapsed && `, linear-gradient(${SYS.windowText}, ${SYS.windowText})`};
	background-size: 5px 1px ${({ $collapsed }) => $collapsed && ', 1px 5px'};
	background-position: center;
	background-repeat: no-repeat;
	font-size: 0;
	line-height: 0;
	color: transparent;
	overflow: hidden;
`;
