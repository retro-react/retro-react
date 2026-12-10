import styled from '@emotion/styled';
import { groove } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { disabledText } from '../../constants/states';
import { SYS } from '../../constants/system';

export const GroupBox = styled.fieldset`
	${groove}
	margin: 0;
	padding: 8px 10px 10px;
	min-width: 0;
	font-family: ${SYSTEM_FONT};
	font-size: ${FONT_SIZES.SMALL};
	color: ${SYS.buttonText};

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
