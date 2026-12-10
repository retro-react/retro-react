import { css } from '@emotion/react';
import { SYS } from './system';

// The four colours of a Windows 95 3D edge. They follow the colour scheme.
const EDGE_DARKEST = SYS.buttonDkShadow;
const EDGE_SHADOW = SYS.buttonShadow;
const EDGE_LIGHT = SYS.buttonLight;
const EDGE_HIGHLIGHT = SYS.buttonHighlight;

// Each edge is two 1px lines: the border is the outer line and the inset
// shadow is the inner one. The line order differs between windows, buttons
// and fields, as it does in Windows.

/** Raised window edge: panels, menus, windows, tooltips' frames. */
export const raised = css`
	border: 1px solid;
	border-color: ${EDGE_LIGHT} ${EDGE_DARKEST} ${EDGE_DARKEST} ${EDGE_LIGHT};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${EDGE_HIGHLIGHT},
		inset -1px -1px 0 ${EDGE_SHADOW};
`;

/** Raised button edge: white on the outside, where a window has light grey. */
export const raisedButton = css`
	border: 1px solid;
	border-color: ${EDGE_HIGHLIGHT} ${EDGE_DARKEST} ${EDGE_DARKEST}
		${EDGE_HIGHLIGHT};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${EDGE_LIGHT},
		inset -1px -1px 0 ${EDGE_SHADOW};
`;

/** Sunken field edge: text fields, list boxes, check boxes. */
export const sunken = css`
	border: 1px solid;
	border-color: ${EDGE_SHADOW} ${EDGE_HIGHLIGHT} ${EDGE_HIGHLIGHT}
		${EDGE_SHADOW};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${EDGE_DARKEST},
		inset -1px -1px 0 ${EDGE_LIGHT};
`;

/** A button while it is held down. */
export const pressed = css`
	border: 1px solid;
	border-color: ${EDGE_DARKEST} ${EDGE_HIGHLIGHT} ${EDGE_HIGHLIGHT}
		${EDGE_DARKEST};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${EDGE_SHADOW},
		inset -1px -1px 0 ${EDGE_LIGHT};
`;

/** Single-line sunken edge used by status bar fields and the taskbar tray. */
export const statusField = css`
	border: 1px solid;
	border-color: ${EDGE_SHADOW} ${EDGE_HIGHLIGHT} ${EDGE_HIGHLIGHT}
		${EDGE_SHADOW};
	border-radius: 0;
	box-shadow: none;
`;

export const windowFrame = raised;

/** Etched line around a group box: a grey line with a white one beside it. */
export const groove = css`
	border: 1px solid ${EDGE_SHADOW};
	border-radius: 0;
	box-shadow:
		inset 1px 1px 0 ${EDGE_HIGHLIGHT},
		1px 1px 0 ${EDGE_HIGHLIGHT};
`;
