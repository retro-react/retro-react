import { useRef } from 'react';
import { Button, Modal, styled } from 'retro-react';
import type { Icon } from '../icons';

const Layout = styled.div`
	display: flex;
	gap: 16px;
	max-width: 320px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0 0 8px;
	}
`;

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 8px;
`;

interface AboutDialogProps {
	open: boolean;
	onClose: () => void;
	/** Name of the program the dialog is about. */
	name: string;
	icon: Icon;
}

export const AboutDialog = ({
	open,
	onClose,
	name,
	icon: Icon,
}: AboutDialogProps) => {
	const okButton = useRef<HTMLButtonElement>(null);

	return (
		<Modal
			initialFocus={okButton}
			open={open}
			onClose={onClose}
			title={`About ${name}`}
		>
			<Layout>
				<Icon />
				<div>
					<p>
						<strong>{name}</strong>
					</p>
					<p>
						Part of the retro-react demo. Every control you see is a component
						from the library.
					</p>
					<p>
						<a
							href="https://github.com/retro-react/retro-react"
							target="_blank"
							rel="noreferrer"
						>
							github.com/retro-react/retro-react
						</a>
					</p>
					<p>
						Not affiliated with any operating system, living or discontinued.
					</p>
				</div>
			</Layout>
			<Footer>
				<Button ref={okButton} onClick={onClose}>
					OK
				</Button>
			</Footer>
		</Modal>
	);
};
