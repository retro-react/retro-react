import styled from '@emotion/styled';

// Windows has no frame around a row of buttons: each keeps its own edge and
// they sit side by side.
export const GroupContainer = styled.div`
	display: inline-flex;

	& > * {
		border-radius: 0;
		margin: 0;
	}

	@media (max-width: 480px) {
		flex-direction: column;
	}
`;
