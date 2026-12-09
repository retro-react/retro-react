import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton } from '../../constants/bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { classicScrollbars } from '../../constants/scrollbars';
import { focusVisible, selectedHighlight } from '../../constants/states';
import getColorScheme, { ComponentColors } from '../../utils/getColorScheme';
import {
	CLOSE_GLYPH,
	fieldBase,
	fieldSize,
	fieldVariant,
	isFieldSize,
} from '../input/fieldStyles';
import { AutocompleteSizes, AutocompleteVariants } from './Autocomplete';

export const AutocompleteContainer = styled.div`
	position: relative;
	display: inline-flex;
	flex-direction: column;
	width: auto;
	font-family: ${SYSTEM_FONT};
`;

export const AutocompleteInput = styled.input<{
	$variant: AutocompleteVariants;
	$color?: ComponentColors | 'greyscale';
	$size: AutocompleteSizes;
}>`
	${fieldBase}
	width: auto;
	min-width: ${(props) => (props.$size === 'small' ? '150px' : '200px')};
	${(props) => fieldSize(isFieldSize(props.$size) ? props.$size : 'medium')}

	/* Both variants are white fields: filled is sunken, outlined is flat. */
	${(props) =>
		fieldVariant(props.$variant === 'outlined' ? 'outlined' : 'classic')}

	/* Only a colour the consumer asked for is drawn, as a ring on focus. */
	${(props) => {
		if (!props.$color) return null;
		const color =
			props.$color === 'greyscale'
				? WIN31_BUTTON_SHADOW
				: getColorScheme(props.$color, props.theme);
		return css`
			&:focus {
				outline: 1px solid ${color};
				${props.$variant === 'outlined' && `border-color: ${color};`}
			}
		`;
	}}
`;

// The list of a Windows combo box: white, with a single black line around it.
export const AutocompleteDropdown = styled.div`
	position: absolute;
	top: 100%;
	left: 0;
	right: 0;
	z-index: 1000;
	box-sizing: border-box;
	background: ${VGA_WHITE};
	border: 1px solid ${VGA_BLACK};
	max-height: 200px;
	overflow-y: auto;
	display: block;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;

	${classicScrollbars}
`;

export const AutocompleteOption = styled.div<{
	$highlighted: boolean;
}>`
	padding: 1px 4px;
	cursor: default;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	line-height: 13px;
	color: ${VGA_BLACK};
	background: ${VGA_WHITE};
	border: none;

	${(props) => props.$highlighted && selectedHighlight}

	&:hover {
		${selectedHighlight}
	}
`;

export const AutocompleteStatus = styled.div`
	padding: 1px 4px;
	font-size: 11px;
	line-height: 13px;
	color: ${VGA_BLACK};
	cursor: default;
`;

export const AutocompleteWrapper = AutocompleteContainer;
export const SuggestionsList = AutocompleteDropdown;
export const SuggestionItem = AutocompleteOption;

export const ClearButton = styled.button`
	position: absolute;
	box-sizing: border-box;
	right: 2px;
	top: 2px;
	bottom: 2px;
	width: 16px;
	margin: 0;
	padding: 0;
	background: ${CLOSE_GLYPH} center no-repeat ${WIN31_BUTTON_FACE};
	${raisedButton}
	/* The X is drawn as a pixel glyph; the text child stays for readers. */
	font-size: 0;
	color: transparent;
	cursor: pointer;

	&:active:not(:disabled) {
		${pressed}
		background-position: calc(50% + 1px) calc(50% + 1px);
	}

	${focusVisible(-3)}

	&:focus-visible {
		outline-color: ${VGA_BLACK};
	}

	&:disabled {
		cursor: not-allowed;
	}
`;
