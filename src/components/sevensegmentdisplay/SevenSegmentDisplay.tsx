/** @jsxImportSource theme-ui */
import React, { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import getColorScheme, { ComponentColors } from '../../utils/getColorScheme';
import { SevenSegmentDisplayContainer } from './SevenSegmentDisplay.styled';

export interface SevenSegmentDisplayProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The value to display on the seven segment display. A negative value
	 * gets a minus sign and a fractional value gets a decimal point. Anything
	 * that is not a finite number shows as 0.
	 *
	 * @default 0
	 */
	value: number;
	/**
	 * The color of the seven segment display. Accepts any color from the library color scheme or a hex color.
	 *
	 * @default 'black'
	 */
	color?: ComponentColors | string;
	/**
	 * Extra thickness added to the segments as a border.
	 *
	 * @default 'none'
	 */
	segmentThickness?: 'none' | 'thin' | 'thick';
	/**
	 * The size of each digit: 16, 32 or 64 pixels wide and twice as tall.
	 *
	 * @default 'medium'
	 */
	size?: 'small' | 'medium' | 'large';
	/**
	 * Pad the whole-number part of the value with leading zeros up to this
	 * many digits. If the value has more digits than this, all digits render.
	 *
	 * @default undefined
	 */
	digits?: number;
	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

const segments = [
	['a', 'b', 'c', 'd', 'e', 'f'],
	['b', 'c'],
	['a', 'b', 'g', 'e', 'd'],
	['a', 'b', 'g', 'c', 'd'],
	['f', 'g', 'b', 'c'],
	['a', 'f', 'g', 'c', 'd'],
	['a', 'f', 'g', 'e', 'c', 'd'],
	['a', 'b', 'c'],
	['a', 'b', 'c', 'd', 'e', 'f', 'g'],
	['a', 'b', 'c', 'd', 'f', 'g'],
];

const segmentStyles: { [key: string]: React.CSSProperties } = {
	a: {
		top: 0,
		left: '10%',
		width: '80%',
		height: '10%',
	},
	b: {
		top: '10%',
		right: 0,
		width: '10%',
		height: '40%',
	},
	c: {
		bottom: '10%',
		right: 0,
		width: '10%',
		height: '40%',
	},
	d: {
		bottom: 0,
		left: '10%',
		width: '80%',
		height: '10%',
	},
	e: {
		bottom: '10%',
		left: 0,
		width: '10%',
		height: '40%',
	},
	f: {
		top: '10%',
		left: 0,
		width: '10%',
		height: '40%',
	},
	g: {
		top: '45%',
		left: '10%',
		width: '80%',
		height: '10%',
	},
};

/**
 * A seven segment display component. Useful for displaying visitor counts, scores, etc.
 * Does not use font files, so it is compatible with all browsers.
 *
 * @example
 * <SevenSegmentDisplay value={1946} color="black" segmentThickness="none" />
 */
export const SevenSegmentDisplay = forwardRef<
	HTMLDivElement,
	SevenSegmentDisplayProps
>(
	(
		{
			className,
			value = 0,
			segmentThickness = 'none',
			color = 'black',
			size = 'medium',
			digits: digitCount,
			sx,
			...rest
		},
		ref,
	) => {
		const safeValue = Number.isFinite(value) ? value : 0;
		const isNegative = safeValue < 0;

		const [whole, fraction] = Math.abs(safeValue).toString().split('.');
		const padded = digitCount ? whole.padStart(digitCount, '0') : whole;
		const characters = (fraction ? `${padded}.${fraction}` : padded)
			.split('')
			.filter((char) => /[0-9.]/.test(char));

		const colorScheme = getColorScheme(color);

		const segmentSize = {
			small: 16,
			medium: 32,
			large: 64,
		}[size];

		const thickness = {
			thin: segmentSize === 16 ? '2px' : segmentSize === 32 ? '3px' : '5px',
			thick: segmentSize === 16 ? '3px' : segmentSize === 32 ? '4px' : '8px',
			none: '0px',
		}[segmentThickness];

		return (
			<SevenSegmentDisplayContainer
				className={classNames(
					'seven-segment-display-root',
					className,
					commonClassNames,
				)}
				ref={ref}
				sx={sx}
				role="img"
				aria-label={String(safeValue)}
				{...rest}
			>
				{isNegative && (
					<div
						aria-hidden
						className="seven-segment-display-sign"
						style={{
							display: 'inline-block',
							width: `${segmentSize * 0.6}px`,
							height: `${segmentSize * 2}px`,
							position: 'relative',
						}}
					>
						<div
							style={{
								position: 'absolute',
								top: '50%',
								left: '10%',
								right: '10%',
								height: thickness === '0px' ? '3px' : thickness,
								backgroundColor: colorScheme,
								transform: 'translateY(-50%)',
							}}
						/>
					</div>
				)}
				{characters.map((digit, index) => {
					if (digit === '.') {
						return (
							<div
								key={`retro-display-point-${index}`}
								className="seven-segment-display-point"
								style={{
									display: 'inline-block',
									position: 'relative',
									width: `${segmentSize * 0.2}px`,
									height: `${segmentSize * 2}px`,
								}}
							>
								<div
									style={{
										position: 'absolute',
										bottom: 0,
										left: 0,
										width: '100%',
										height: '10%',
										backgroundColor: colorScheme,
									}}
								/>
							</div>
						);
					}
					const activeSegments = segments[Number(digit)];
					return (
						<div
							key={`retro-display-${digit}-${index}`}
							className="seven-segment-display-digit"
							style={{
								display: 'inline-block',
								position: 'relative',
								width: `${segmentSize}px`,
								height: `${segmentSize * 2}px`,
							}}
						>
							{Object.keys(segmentStyles).map((segment) => (
								<div
									key={`retro-display-${digit}-${index}-${segment}`}
									className="seven-segment-display-segment"
									style={{
										...segmentStyles[segment],
										position: 'absolute',
										backgroundColor: colorScheme,
										opacity: activeSegments.includes(segment) ? 1 : 0.1,
										border: `${thickness} solid ${colorScheme}`,
										boxSizing: 'border-box',
									}}
								></div>
							))}
						</div>
					);
				})}
			</SevenSegmentDisplayContainer>
		);
	},
);

SevenSegmentDisplay.displayName = 'SevenSegmentDisplay';
