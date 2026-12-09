import { css } from '@emotion/react';
import styled from '@emotion/styled';
import {
	pressed,
	raisedButton,
	statusField,
	sunken,
} from '../../constants/bevels';
import {
	VGA_BLACK,
	VGA_WHITE,
	WIN31_BLUE,
	WIN31_BUTTON_FACE,
} from '../../constants/colors';
import { SYSTEM_FONT } from '../../constants/fonts';
import { SPACING } from '../../constants/spacing';
import { disabledText, focusVisible } from '../../constants/states';
import getColorScheme from '../../utils/getColorScheme';
import type { UploadColor } from './DocumentUpload';

const WELL_INSET = 6;

// The root is a grey panel. The white sunken well inside it is drawn by the
// FocusRing element, so the content sits on top of it.
export const DropzoneWrapper = styled.label<{
	$hasFile: boolean;
	$isDragOver: boolean;
	$isPressed: boolean;
	$isUploading: boolean;
	$disabled?: boolean;
	$color: UploadColor;
}>`
	position: relative;
	display: flex;
	align-items: center;
	justify-content: ${(props) => (props.$hasFile ? 'flex-start' : 'center')};
	padding: ${WELL_INSET + 12}px;
	width: 100%;
	max-width: 100%;
	min-height: 96px;
	box-sizing: border-box;
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	font-weight: normal;
	cursor: ${(props) =>
		props.$disabled ? 'not-allowed' : props.$isUploading ? 'wait' : 'default'};
	transition: none;

	& > span:first-of-type {
		background: ${(props) => (props.$disabled ? WIN31_BUTTON_FACE : VGA_WHITE)};

		${(props) =>
			props.$isDragOver &&
			css`
				outline: 1px dotted
					${
						props.$color === 'primary'
							? VGA_BLACK
							: getColorScheme(props.$color, props.theme)
					};
				outline-offset: -4px;
			`}
	}

	${(props) =>
		props.$disabled &&
		css`
			${disabledText}

			p {
				color: inherit;
			}
		`}
`;

/* Visually hidden rather than display: none, so it stays keyboard reachable. */
export const HiddenInput = styled.input`
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	border: 0;
	overflow: hidden;
	clip: rect(0 0 0 0);
	white-space: nowrap;

	/* The well shows the focus on the input's behalf. */
	&:focus-visible + span {
		outline: 1px dotted ${VGA_BLACK};
		outline-offset: -4px;
	}
`;

export const FocusRing = styled.span`
	position: absolute;
	box-sizing: border-box;
	inset: ${WELL_INSET}px;
	${sunken}
	pointer-events: none;
`;

const aboveWell = css`
	position: relative;
	z-index: 1;
`;

export const UploadPrompt = styled.div`
	${aboveWell}
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: ${SPACING.XS};
	text-align: center;
`;

const text = css`
	margin: 0;
	font-family: ${SYSTEM_FONT};
	font-size: 11px;
	font-weight: normal;
	line-height: 13px;
`;

export const UploadText = styled.p`
	${text}
	color: ${VGA_BLACK};
`;

export const SubText = styled.p`
	${text}
	color: ${VGA_BLACK};
`;

export const ProgressWrapper = styled.div`
	${aboveWell}
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: ${SPACING.SM};
	font-family: ${SYSTEM_FONT};
	color: ${VGA_BLACK};
`;

export const ProgressText = styled.div`
	${text}
`;

// A Windows progress bar: navy blocks in a single-line sunken field.
export const ProgressBar = styled.div`
	display: flex;
	gap: 2px;
	box-sizing: border-box;
	height: 16px;
	padding: 2px;
	background: ${WIN31_BUTTON_FACE};
	${statusField}
`;

export const ProgressBlock = styled.span<{ $filled: boolean }>`
	width: 8px;
	background: ${(props) => (props.$filled ? WIN31_BLUE : 'transparent')};

	@media (forced-colors: active) {
		forced-color-adjust: none;
		background: ${(props) => (props.$filled ? 'Highlight' : 'transparent')};
	}
`;

export const FileSelectedWrapper = styled.div`
	${aboveWell}
	display: flex;
	align-items: flex-start;
	gap: ${SPACING.LG};
	width: 100%;
	max-width: 100%;
	color: ${VGA_BLACK};
	box-sizing: border-box;
	overflow: hidden;

	svg {
		flex-shrink: 0;
	}
`;

export const FileInfo = styled.div`
	display: flex;
	flex-direction: column;
	gap: ${SPACING.XXS};
	min-width: 0;
	flex-grow: 1;
	flex-shrink: 1;
	overflow: hidden;
`;

export const FileHeader = styled.div`
	display: flex;
	align-items: center;
	gap: ${SPACING.SM};
`;

export const FileType = styled.span<{ $color?: UploadColor }>`
	${text}
	color: ${VGA_BLACK};
`;

export const FileStatus = styled.span`
	${text}
	color: ${VGA_BLACK};
`;

export const FileName = styled.span`
	${text}
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`;

export const FileSize = styled.span`
	${text}
`;

export const FileDate = styled.span`
	${text}
`;

export const RemoveButton = styled.button<{ $color?: UploadColor }>`
	display: flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	min-width: 75px;
	height: 23px;
	flex-shrink: 0;
	margin: 0 0 0 auto;
	padding: 3px 12px;
	${raisedButton};
	background: ${WIN31_BUTTON_FACE};
	color: ${VGA_BLACK};
	font-size: 11px;
	line-height: 1;
	font-family: ${SYSTEM_FONT};
	cursor: pointer;
	transition: none;

	&:active:not(:disabled) {
		${pressed};
		padding: 4px 11px 2px 13px;
	}

	${focusVisible(-4)}

	&:disabled {
		cursor: not-allowed;
		${disabledText}
	}
`;

export const ButtonLabel = styled.span``;
