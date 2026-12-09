/** @jsxImportSource theme-ui */
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import {
	pressed,
	raised,
	raisedButton,
	statusField,
} from '../../constants/bevels';
import { SCREEN_XM } from '../../constants/breakpoints';
import {
	VGA_BLACK,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import {
	focusVisible,
	reducedMotion,
	selectedHighlight,
} from '../../constants/states';
import { NavbarVariant } from './Navbar';

// Every variant is grey chrome. They differ in their edge and in how the
// items are drawn.
const containerEdge = (variant: NavbarVariant) => {
	switch (variant) {
		case 'menu-bar':
			return css`
				padding: 0;
				border-bottom: 1px solid ${WIN31_BUTTON_SHADOW};
			`;
		case 'status-bar':
			return css`
				padding: 2px 0 0;
				justify-content: flex-start;
			`;
		default:
			return css`
				padding: 3px 6px;
				${raised}
			`;
	}
};

// Items of the default variant are buttons. Items of the menu-bar variant
// are flat menu titles that turn navy while open or held. Items of the
// status-bar variant are sunken status fields.
const itemLook = (variant: NavbarVariant, open = false) =>
	variant === 'status-bar'
		? css`
				min-height: 20px;
				padding: 2px 6px;
				background: ${WIN31_BUTTON_FACE};
				${statusField}
				cursor: default;
			`
		: variant === 'menu-bar'
			? css`
					height: 18px;
					padding: 2px 6px;
					border: 0;
					background: transparent;

					&:active {
						${selectedHighlight}
					}

					${open && selectedHighlight}
				`
			: css`
					min-width: 60px;
					height: 23px;
					padding: 3px 12px;
					text-align: center;
					background: ${WIN31_BUTTON_FACE};
					${open ? pressed : raisedButton}
					${open && 'padding: 4px 11px 2px 13px;'}

				&:active {
						${pressed}
						padding: 4px 11px 2px 13px;
					}
				`;

export const NavbarContainer = styled.nav<{
	$variant: NavbarVariant;
}>`
	display: flex;
	box-sizing: border-box;
	align-items: center;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};

	position: sticky;
	top: 0;
	width: 100%;
	z-index: 1000;
	justify-content: space-between;
	${({ $variant }) => containerEdge($variant)}
`;

export const NavbarItemsContainer = styled.ul<{
	$open: boolean;
	$variant: NavbarVariant;
}>`
	display: flex;
	box-sizing: border-box;
	flex-direction: row;
	align-items: center;
	gap: ${({ $variant }) =>
		$variant === 'menu-bar' ? '0' : $variant === 'status-bar' ? '2px' : '6px'};
	list-style: none;
	margin: 0;
	padding: 0;

	@media (max-width: ${SCREEN_XM}px) {
		flex-direction: column;
		align-items: stretch;
		gap: 2px;
		max-height: ${({ $open }) => ($open ? '100vh' : '0')};
		${raised}
		position: absolute;
		top: 100%;
		right: 0;
		width: 100%;
		background: ${WIN31_BUTTON_FACE};
		transition:
			max-height 0.3s ease-in-out,
			visibility 0.3s ease-in-out;
		${reducedMotion}
		visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
		opacity: ${({ $open }) => ($open ? '1' : '0')};
		z-index: 999;
		overflow: hidden;
		padding: 4px;
	}
`;

export const NavbarItemWrapper = styled.li`
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};

	@media (max-width: ${SCREEN_XM}px) {
		width: 100%;
		text-align: center;
	}
`;

export const NavItem = styled.span<{
	$variant: NavbarVariant;
}>`
	display: block;
	box-sizing: border-box;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: normal;
	line-height: 14px;
	white-space: nowrap;
	color: ${VGA_BLACK};
	cursor: pointer;
	position: relative;
	transition: none;
	text-shadow: none;
	${({ $variant }) => itemLook($variant)}

	& a {
		color: inherit;
		text-decoration: none;
		font-family: ${SYSTEM_FONT};

		&:active,
		&:visited,
		&:focus {
			color: inherit;
		}

		${focusVisible(2)}
	}
`;

export const HamburgerMenu = styled.button<{
	$open: boolean;
	$variant: NavbarVariant;
}>`
	display: none;
	box-sizing: border-box;
	z-index: 1001;
	width: 24px;
	height: 22px;
	margin: 0;
	padding: 0;
	${({ $open }) => ($open ? pressed : raisedButton)}
	/* Three black bars, 12px wide. */
	background: ${WIN31_BUTTON_FACE}
		linear-gradient(
			${VGA_BLACK} 0 2px,
			transparent 2px 4px,
			${VGA_BLACK} 4px 6px,
			transparent 6px 8px,
			${VGA_BLACK} 8px 10px
		)
		no-repeat center / 12px 10px;
	cursor: pointer;
	${focusVisible(-4)}

	@media (max-width: ${SCREEN_XM}px) {
		display: block;
	}

	&:active {
		${pressed}
	}
`;

export const NavbarLogoContainer = styled.div`
	display: flex;
	align-items: center;
	gap: 0.5em;
	margin-right: 1em;
`;

export const NavMenuContainer = styled.div`
	position: relative;
	display: inline-block;

	@media (max-width: ${SCREEN_XM}px) {
		display: block;
	}
`;

export const NavMenuTrigger = styled.button<{
	$variant: NavbarVariant;
	$isOpen: boolean;
}>`
	display: block;
	box-sizing: border-box;
	margin: 0;
	border-radius: 0;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: normal;
	line-height: 14px;
	white-space: nowrap;
	color: ${VGA_BLACK};
	cursor: pointer;
	position: relative;
	transition: none;
	text-shadow: none;
	${({ $variant, $isOpen }) => itemLook($variant, $isOpen)}
	${({ $variant }) =>
		$variant === 'menu-bar'
			? css`
					&:focus {
						outline: none;
					}
					&:focus-visible {
						${selectedHighlight}
					}
				`
			: focusVisible(-4)}

	@media (max-width: ${SCREEN_XM}px) {
		width: 100%;
	}
`;

export const NavMenuDropdown = styled.div<{
	$variant: NavbarVariant;
}>`
	position: absolute;
	top: 100%;
	left: 0;
	z-index: 1001;
	box-sizing: border-box;
	${raised}
	padding: 2px;
	background: ${WIN31_BUTTON_FACE};
	min-width: 120px;
`;
