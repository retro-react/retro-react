import { styled } from 'retro-react';

/** A key hint at the right edge of a `MenuItem`, such as "Ctrl+S". */
export const Shortcut = styled.span`
	float: right;
	margin-left: 24px;
`;

const Mark = styled.svg`
	position: absolute;
	left: 5px;
	top: 5px;
`;

/** The tick in front of a `MenuItem` that is switched on. */
export const CheckMark = () => (
	<Mark
		width="7"
		height="7"
		viewBox="0 0 7 7"
		shapeRendering="crispEdges"
		aria-label="Selected"
		role="img"
	>
		<path
			fill="currentColor"
			d="M6 0h1v3H6zM5 1h1v3H5zM4 2h1v3H4zM3 3h1v3H3zM2 4h1v3H2zM1 3h1v3H1zM0 2h1v3H0z"
		/>
	</Mark>
);
