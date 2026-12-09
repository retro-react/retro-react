import styled from '@emotion/styled';
import { Menu } from '../menu';

// Above modals (1001) so a context menu inside a dialog stays visible.
export const Layer = styled(Menu)`
	position: fixed;
	z-index: 1100;
	outline: none;

	.menu-item {
		white-space: nowrap;
	}
`;
