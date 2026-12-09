/** @jsxImportSource theme-ui */
import React, { forwardRef } from 'react';
import { ThemeUICSSObject } from 'theme-ui';
import commonClassNames from '../../constants/commonClassNames';
import { classNames } from '../../utils/classNames';
import * as Sc from './CRT.styled';

export type CRTPhosphor = 'green' | 'amber' | 'white' | 'blue';

export interface CRTProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * The content to display inside the CRT monitor
	 */
	children: React.ReactNode;

	/**
	 * CRT monitor color scheme
	 * @default 'green'
	 */
	phosphor?: CRTPhosphor;

	/**
	 * Enable scanline effect
	 * @default true
	 */
	scanlines?: boolean;

	/**
	 * Enable screen curvature effect
	 * @default true
	 */
	curvature?: boolean;

	/**
	 * Enable flicker effect
	 * @default false
	 */
	flicker?: boolean;

	/**
	 * Intensity of the glow effect (0-1)
	 * @default 0.5
	 */
	glowIntensity?: number;
	/**
	 * Theme UI style object applied to the root element.
	 */
	sx?: ThemeUICSSObject;
}

/**
 * Wraps its children in a CRT monitor effect with phosphor glow, scanlines
 * and screen curvature.
 */
export const CRT = forwardRef<HTMLDivElement, CRTProps>(
	(
		{
			children,
			phosphor = 'green',
			scanlines = true,
			curvature = true,
			flicker = false,
			glowIntensity = 0.5,
			className,
			sx,
			...props
		},
		ref,
	) => {
		return (
			<Sc.CRTContainer
				ref={ref}
				$flicker={flicker}
				sx={sx}
				className={classNames('crt-root', className, commonClassNames)}
				{...props}
			>
				<Sc.CRTScreen $curvature={curvature}>
					<Sc.CRTContent $phosphor={phosphor} $glowIntensity={glowIntensity}>
						{children}
					</Sc.CRTContent>
					{scanlines && (
						<Sc.ScanlineOverlay className="crt-scanlines" aria-hidden="true" />
					)}
				</Sc.CRTScreen>
			</Sc.CRTContainer>
		);
	},
);

CRT.displayName = 'CRT';
