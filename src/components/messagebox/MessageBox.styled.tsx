import styled from '@emotion/styled';

export const Body = styled.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	max-width: 420px;
`;

export const Icon = styled.div`
	flex: none;
	width: 32px;
	height: 32px;

	svg {
		display: block;
	}
`;

export const Message = styled.div`
	flex: 1;
	min-width: 0;
	min-height: 32px;
	display: flex;
	align-items: center;
	overflow-wrap: anywhere;
`;

export const Buttons = styled.div`
	display: flex;
	justify-content: center;
	gap: 6px;
	margin-top: 14px;
`;
