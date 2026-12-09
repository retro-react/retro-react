import styled from '@emotion/styled';
import { pressed, raisedButton, sunken } from '../../constants/bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';

export const BreadcrumbsWrapper = styled.nav`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	padding: 2px 4px;
	/* A white sunken field, like the address bar of an Explorer window. */
	background-color: ${VGA_WHITE};
	color: ${VGA_BLACK};
	${sunken}
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	position: relative;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: ${WIN31_BUTTON_SHADOW} ${WIN31_BUTTON_FACE};

		&::-webkit-scrollbar {
			height: 12px;
		}
		&::-webkit-scrollbar-track {
			background: ${WIN31_BUTTON_FACE};
			border: 1px inset ${WIN31_BUTTON_FACE};
		}
		&::-webkit-scrollbar-thumb {
			background: ${WIN31_BUTTON_SHADOW};
			border: 1px outset ${WIN31_BUTTON_SHADOW};
		}
	}
`;

export const BreadcrumbList = styled.ol`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	margin: 0;
	padding: 0;
	list-style: none;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
	}
`;

export const Breadcrumb = styled.li<{
	$active?: boolean;
	$disabled?: boolean;
}>`
	display: inline-flex;
	align-items: center;
	font-size: inherit;
	color: ${VGA_BLACK};
	${(props) => props.$disabled && disabledText}
	font-weight: ${(props) => (props.$active ? 'bold' : 'normal')};
	white-space: nowrap;
`;

export const BreadcrumbSeparator = styled.span<{
	$type: 'arrow' | 'backslash' | 'dot' | 'pipe';
}>`
	color: ${WIN31_BUTTON_SHADOW};
	font-weight: normal;
	text-shadow: none;
	margin: 0 4px;
	user-select: none;
	font-size: inherit;
`;

export const BreadcrumbAnchor = styled.a<{
	$disabled?: boolean;
}>`
	color: ${(props) => (props.$disabled ? 'inherit' : VGA_BLACK)};
	text-decoration: none;
	padding: 1px 3px;
	background: transparent;
	cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
	pointer-events: ${(props) => (props.$disabled ? 'none' : 'auto')};
	display: inline-flex;
	align-items: center;
	gap: 2px;

	&:hover {
		text-decoration: underline;
	}

	${focusVisible(0)}
`;

export const BreadcrumbActive = styled.span`
	color: ${VGA_BLACK};
	font-weight: bold;
	padding: 1px 3px;
	background: transparent;
	display: inline-flex;
	align-items: center;
	gap: 2px;
`;

export const BreadcrumbIcon = styled.span`
	display: inline-flex;
	align-items: center;
	font-size: ${FONT_SIZES.NORMAL};
	margin-right: 2px;
`;

export const CopyButton = styled.button`
	box-sizing: border-box;
	height: 17px;
	background: ${WIN31_BUTTON_FACE};
	${raisedButton}
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	line-height: 13px;
	padding: 1px 6px;
	margin-left: 8px;
	cursor: pointer;

	&:active {
		${pressed}
		padding: 2px 5px 0 7px;
	}

	${focusVisible(-3)}
`;

export const TruncationIndicator = styled.span`
	color: ${WIN31_BUTTON_SHADOW};
	font-weight: normal;
	margin: 0 4px;
	cursor: help;
	user-select: none;
	position: relative;
`;
