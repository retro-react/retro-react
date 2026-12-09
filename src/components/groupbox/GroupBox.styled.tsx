import styled from '@emotion/styled';
import { groove } from '../../constants/bevels';
import { VGA_BLACK } from '../../constants/colors';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText } from '../../constants/states';

export const GroupBox = styled.fieldset`
	${groove}
	margin: 0;
	padding: 8px 10px 10px;
	min-width: 0;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.SMALL};
	color: ${VGA_BLACK};

	&:disabled > legend {
		${disabledText}
	}
`;

export const Legend = styled.legend`
	padding: 0 3px;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.SMALL};
	line-height: 1.2;
`;
