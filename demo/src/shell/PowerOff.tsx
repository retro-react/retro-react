import { Button, styled } from 'retro-react';

const Screen = styled.div`
	position: fixed;
	inset: 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 16px;
	background: #000;
	color: #c0c0c0;
	font:
		16px 'Courier New',
		monospace;
	text-align: center;
`;

/** The screen left behind after Shut Down. */
export const PowerOff = ({ onStart }: { onStart: () => void }) => (
	<Screen>
		<p>The desktop has shut down. Your files are where you left them.</p>
		{/* eslint-disable-next-line jsx-a11y/no-autofocus -- nothing else is on screen */}
		<Button autoFocus onClick={onStart}>
			Switch on
		</Button>
	</Screen>
);
