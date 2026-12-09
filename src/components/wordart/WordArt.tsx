/** @jsxImportSource theme-ui */
import { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './WordArt.styled';

export type WordArtStyle =
	| 'classic'
	| 'beveled'
	| 'shadowed'
	| 'outlined'
	| 'retro3d'
	| 'pixelated'
	| 'rainbow'
	| 'wavy'
	| 'curved'
	| 'arch'
	| 'extruded'
	| 'perspective'
	| 'inflate';

export type WordArtVariant =
	'primary' | 'secondary' | 'success' | 'warning' | 'retro' | 'terminal';

export type WordArtSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface WordArtProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The art style of the WordArt.
	 * - classic: Plain retro text
	 * - beveled: Raised 3D effect with borders
	 * - shadowed: Drop shadow effect
	 * - outlined: Outlined text with retro colors
	 * - retro3d: 3D text effect
	 * - pixelated: Bitmap-style text
	 * - rainbow: Rainbow gradient
	 * - wavy: Wavy text transformation
	 * - curved: 3D perspective curved effect
	 * - arch: Arched text with each letter positioned on its own. Needs a
	 *   string child and shapes the first 20 characters.
	 * - extruded: Thick 3D dimensional text with deep shadow layers
	 * - perspective: 3D perspective transformation
	 * - inflate: Inflated bubble-like effect
	 *
	 * `rainbow`, `wavy`, `curved`, `arch` and `extruded` have their own colours
	 * and ignore `variant`.
	 *
	 * @default 'classic'
	 */
	artStyle?: WordArtStyle;
	/**
	 * The visual variant of the WordArt.
	 * - primary: Blue
	 * - secondary: Gray
	 * - success: Green
	 * - warning: Orange
	 * - retro: Rainbow colors
	 * - terminal: Green terminal text style
	 *
	 * @default 'primary'
	 */
	variant?: WordArtVariant;
	/**
	 * The size of the WordArt.
	 *
	 * @default 'medium'
	 */
	size?: WordArtSize;
	/**
	 * The rotation of the WordArt in degrees.
	 *
	 * @default 0
	 */
	rotation?: number;
	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

const visuallyHidden: React.CSSProperties = {
	position: 'absolute',
	width: 1,
	height: 1,
	margin: -1,
	padding: 0,
	overflow: 'hidden',
	clip: 'rect(0, 0, 0, 0)',
	whiteSpace: 'nowrap',
	border: 0,
};

/**
 * Decorative text in the style of 90s desktop publishing WordArt. Combine a
 * color `variant` with an `artStyle` such as beveled, shadowed, outlined,
 * pixelated or rainbow.
 *
 * @example
 * // Beveled text
 * <WordArt variant="primary" artStyle="beveled">
 * 	RETRO COMPUTING
 * </WordArt>
 *
 * // Terminal-style text
 * <WordArt variant="terminal" artStyle="outlined">
 * 	SYSTEM READY
 * </WordArt>
 */
export const WordArt = forwardRef<HTMLDivElement, WordArtProps>(
	(
		{
			id,
			sx,
			className,
			children,
			variant = 'primary',
			artStyle = 'classic',
			size = 'medium',
			rotation = 0,
			...rest
		},
		ref,
	): React.ReactElement => {
		// The arch style positions each letter in its own span. Screen readers
		// would spell those out, so they are hidden and the whole string is
		// repeated once in a visually hidden span. That span comes last so the
		// nth-child rules for the letters keep their positions.
		const renderText = () => {
			if (artStyle === 'arch' && typeof children === 'string') {
				return (
					<>
						{children.split('').map((char, index) => (
							<span key={index} aria-hidden="true">
								{char === ' ' ? '\u00A0' : char}
							</span>
						))}
						<span style={visuallyHidden}>{children}</span>
					</>
				);
			}
			return children;
		};

		return (
			<Sc.WordArt
				$variant={variant}
				$size={size}
				$artStyle={artStyle}
				$rotation={rotation}
				ref={ref}
				id={id}
				sx={sx}
				className={classNames('wordart-root', className, commonClassNames)}
				{...rest}
			>
				{renderText()}
			</Sc.WordArt>
		);
	},
);

WordArt.displayName = 'WordArt';
