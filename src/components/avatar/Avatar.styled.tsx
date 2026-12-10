import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { sunken } from '../../constants/bevels';
import { FONT_SIZES, SYSTEM_FONT } from '../../constants/fonts';
import { systemColor, systemTextColor } from '../../constants/systemColors';
import { AvatarColor, AvatarSize, AvatarVariant } from './Avatar';

const sizeStyles = {
	small: '32px',
	medium: '48px',
	large: '64px',
};

const fontSizeStyles = {
	small: FONT_SIZES.SMALL,
	medium: FONT_SIZES.MEDIUM,
	large: FONT_SIZES.LARGE,
};

export const Avatar = styled.div<{
	$color: AvatarColor;
	$size: AvatarSize;
	$rounded: boolean;
	$variant: AvatarVariant;
	$src?: string;
}>`
	font-family: ${SYSTEM_FONT};
	font-weight: normal;
	box-sizing: border-box;
	font-size: ${(props) => fontSizeStyles[props.$size]};
	color: ${(props) => systemTextColor(props.$color, props.theme)};
	text-align: center;
	line-height: 1;
	background: ${(props) =>
		props.$src
			? `url(${JSON.stringify(props.$src)}) center/cover`
			: systemColor(props.$color, props.theme)};
	width: ${(props) => sizeStyles[props.$size]};
	height: ${(props) => sizeStyles[props.$size]};
	${sunken}
	overflow: hidden;
	position: relative;
	border-radius: 0;

	${(props) =>
		props.$variant === 'circle' &&
		css`
			border-radius: 50%;
		`}

	${(props) =>
		props.$variant === 'square' &&
		props.$rounded &&
		css`
			border-radius: 4px;
		`}

	${(props) =>
		!props.$src &&
		css`
			display: flex;
			align-items: center;
			justify-content: center;
			background: ${systemColor(props.$color, props.theme)};
		`}
`;
