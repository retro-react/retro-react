import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { pressed, raisedButton, statusField } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { focusVisible } from '../../constants/states';
import { systemColor, systemTextColor } from '../../constants/systemColors';
import type { ChipColor } from './Chip';

export const Chip = styled.div<{ $color: ChipColor; $clickable?: boolean }>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	position: relative;
	min-height: 18px;
	padding: 1px 6px;
	font-size: ${FONT_SIZES.NORMAL};
	font-family: ${SYSTEM_FONT};
	font-weight: normal;
	line-height: 14px;
	background: ${({ $color, theme }) => systemColor($color, theme)};
	color: ${({ $color, theme }) => systemTextColor($color, theme)};
	cursor: default;
	user-select: none;

	/* A label is drawn like a status bar field, a clickable one like a button */
	${statusField}

	${({ $clickable }) =>
		$clickable &&
		css`
			${raisedButton}

			&:active {
				${pressed}
				padding: 2px 5px 0 7px;
			}

			${focusVisible(-3)}
		`}
`;
