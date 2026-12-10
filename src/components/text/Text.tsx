/** @jsxImportSource theme-ui */
import { CSSProperties, forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import { ComponentColors } from '../../utils/getColorScheme';
import * as Sc from './Text.styled';

export type TextVariant =
	| 'h1'
	| 'h2'
	| 'h3'
	| 'h4'
	| 'h5'
	| 'h6'
	| 'body1'
	| 'body2'
	| 'paragraph'
	| 'small';

export type TextColor = ComponentColors | CSSProperties['color'];

export interface TextProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The variant of the Text. `h1` to `h6` render the matching heading
	 * element in bold. The other variants render a `p` and differ in font size.
	 *
	 * @default 'paragraph'
	 */
	variant?: TextVariant;
	/**
	 * The color of the Text. Supports css color property and theme colors from library.
	 * Colors included in theme are: `primary`, `secondary`, `success`, `error`, `warn`, `greyscale` and `rainbow`.
	 * The default black is the button text colour of the colour scheme, so it
	 * stays readable in a high contrast scheme.
	 *
	 * @default '#000000'
	 */
	color?: TextColor;
	/**
	 * Add a two-step text shadow that makes the text look raised.
	 *
	 * @default false
	 */
	bevel?: boolean;
	/**
	 * Make the Text blink once a second. It does not blink with
	 * `prefers-reduced-motion`.
	 *
	 * @default false
	 */
	blink?: boolean;
	/**
	 * The alignment of the Text.
	 *
	 * @default 'left'
	 */
	align?: CSSProperties['textAlign'];
	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

const variantToElementMap: Record<
	TextVariant,
	'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
> = {
	h1: 'h1',
	h2: 'h2',
	h3: 'h3',
	h4: 'h4',
	h5: 'h5',
	h6: 'h6',
	body1: 'p',
	body2: 'p',
	paragraph: 'p',
	small: 'p',
};

/**
 * Text with different variants. Used instead of HTML tags. Has bevel and blink effects.
 * Each variant has a fixed font size. Use `paragraph` variant for generic text blocks.
 *
 * You can target the `Text` component with the global class `.text-root` in order to change the font family.
 *
 * @example
 * <Text variant="h1">
 * 	Heading 1
 * </Text>
 */
export const Text = forwardRef<HTMLDivElement, TextProps>(
	(
		{
			id,
			className,
			children,
			color = '#000000',
			variant = 'paragraph',
			align = 'left',
			bevel = false,
			blink = false,
			sx,
			...rest
		},
		ref,
	): React.ReactElement => {
		const ElementType = variantToElementMap[variant];

		return (
			<Sc.Text
				as={ElementType}
				$align={align}
				$bevel={bevel}
				$blink={blink}
				$color={color}
				$variant={variant}
				ref={ref}
				id={id}
				sx={sx}
				className={classNames('text-root', className, commonClassNames)}
				{...rest}
			>
				{children}
			</Sc.Text>
		);
	},
);

Text.displayName = 'Text';
