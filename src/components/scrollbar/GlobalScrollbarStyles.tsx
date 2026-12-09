import { css, Global } from '@emotion/react';
import {
	VGA_BLACK,
	VGA_GREEN,
	VGA_YELLOW,
	WIN31_BUTTON_FACE,
	WIN31_BUTTON_SHADOW,
} from '../../constants/colors';
import { classicScrollbarRules } from '../../constants/scrollbars';
import { ScrollbarVariant } from './Scrollbar';

// Matches the root's own scrollbar as well as those of its descendants.
const scoped = (variant: ScrollbarVariant, pseudo: string) => {
	const root = `.scrollbar-root.scrollbar--${variant}`;
	return `${root}${pseudo}, ${root} ${pseudo}`;
};

const TERMINAL = {
	terminal: {
		track: VGA_BLACK,
		thumb: VGA_GREEN,
		thumbActive: '#009900',
	},
	amber: {
		track: '#2b1810',
		thumb: VGA_YELLOW,
		thumbActive: '#cc9900',
	},
};

const getTerminalStyles = (variant: 'terminal' | 'amber') => css`
	${scoped(variant, '::-webkit-scrollbar')} {
		width: 16px;
		height: 16px;
		background-color: ${TERMINAL[variant].track};
		border: 1px solid #333;
	}

	${scoped(variant, '::-webkit-scrollbar-track')},
	${scoped(variant, '::-webkit-scrollbar-corner')} {
		background-color: ${TERMINAL[variant].track};
	}

	${scoped(variant, '::-webkit-scrollbar-thumb')} {
		background-color: ${TERMINAL[variant].thumb};
		border: 1px solid #444;
		min-height: 20px;
	}

	${scoped(variant, '::-webkit-scrollbar-thumb:active')} {
		background-color: ${TERMINAL[variant].thumbActive};
		border: 1px solid #222;
	}

	${scoped(variant, '::-webkit-scrollbar-button')} {
		background-color: ${TERMINAL[variant].track};
		border: 1px solid #444;
		height: 16px;
		width: 16px;
	}

	${scoped(variant, '::-webkit-scrollbar-button:active')} {
		border: 1px solid #222;
	}
`;

const getScrollbarStyles = (variant: ScrollbarVariant) =>
	variant === 'terminal' || variant === 'amber'
		? getTerminalStyles(variant)
		: classicScrollbarRules(
				(pseudo) => scoped(variant, pseudo),
				variant === 'windows' ? WIN31_BUTTON_SHADOW : WIN31_BUTTON_FACE,
			);

interface GlobalScrollbarStylesProps {
	variant: ScrollbarVariant;
}

export const GlobalScrollbarStyles: React.FC<GlobalScrollbarStylesProps> = ({
	variant,
}) => {
	return <Global styles={getScrollbarStyles(variant)} />;
};
