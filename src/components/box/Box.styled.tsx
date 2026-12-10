import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { groove, raised, sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { SPACING } from '../../constants/spacing';
import { SYS } from '../../constants/system';
import { BoxVariants } from './Box';

const getBoxVariantStyles = (variant: BoxVariants) => {
	const raisedStyles = css`
		background: ${SYS.buttonFace};
		${raised}
	`;

	const sunkenStyles = css`
		background: ${SYS.buttonFace};
		${sunken}
	`;

	const flatStyles = css`
		background: ${SYS.buttonFace};
		border: 1px solid ${SYS.buttonShadow};
		box-shadow: none;
	`;

	const panelStyles = css`
		background: ${SYS.buttonFace};
		${groove}
	`;

	switch (variant) {
		case 'raised':
			return raisedStyles;
		case 'sunken':
			return sunkenStyles;
		case 'flat':
			return flatStyles;
		case 'panel':
			return panelStyles;
		default:
			return panelStyles;
	}
};

export const Box = styled.div<{
	$variant: BoxVariants;
}>`
	font-family: ${SYSTEM_FONT};
	box-sizing: border-box;
	position: relative;
	padding: ${SPACING.MD};
	border-radius: 0;
	color: ${SYS.buttonText};
	font-size: ${FONT_SIZES.NORMAL};
	font-weight: normal;

	text-shadow: none;

	${(props) => getBoxVariantStyles(props.$variant)}
`;
