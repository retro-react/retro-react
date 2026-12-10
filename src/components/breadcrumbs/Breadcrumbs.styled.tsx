import styled from '@emotion/styled';
import { pressed, raisedButton, sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText, focusVisible } from '../../constants/states';
import { SYS } from '../../constants/system';

export const BreadcrumbsWrapper = styled.nav`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	box-sizing: border-box;
	min-height: 23px;
	padding: 2px 4px;
	/* A white sunken field, like the address bar of an Explorer window. */
	background-color: ${SYS.window};
	color: ${SYS.windowText};
	${sunken}
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	position: relative;

	@media (max-width: 768px) {
		flex-wrap: nowrap;
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: ${SYS.buttonShadow} ${SYS.buttonFace};

		&::-webkit-scrollbar {
			height: 12px;
		}
		&::-webkit-scrollbar-track {
			background: ${SYS.buttonFace};
			border: 1px inset ${SYS.buttonFace};
		}
		&::-webkit-scrollbar-thumb {
			background: ${SYS.buttonShadow};
			border: 1px outset ${SYS.buttonShadow};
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
	color: ${SYS.windowText};
	${(props) => props.$disabled && disabledText}
	font-weight: ${(props) => (props.$active ? 'bold' : 'normal')};
	white-space: nowrap;
`;

export const BreadcrumbSeparator = styled.span<{
	$type: 'arrow' | 'backslash' | 'dot' | 'pipe';
}>`
	color: ${SYS.grayText};
	font-weight: normal;
	text-shadow: none;
	margin: 0 4px;
	user-select: none;
	font-size: inherit;
`;

export const BreadcrumbAnchor = styled.a<{
	$disabled?: boolean;
}>`
	color: ${(props) => (props.$disabled ? 'inherit' : SYS.windowText)};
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
	color: ${SYS.windowText};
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
	background: ${SYS.buttonFace};
	${raisedButton}
	color: ${SYS.buttonText};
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
	color: ${SYS.grayText};
	font-weight: normal;
	margin: 0 4px;
	cursor: help;
	user-select: none;
	position: relative;
`;
