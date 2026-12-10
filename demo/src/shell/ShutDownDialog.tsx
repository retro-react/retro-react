import { type FormEvent, useState } from 'react';
import { Button, Modal, Radio, RadioGroup, styled } from 'retro-react';
import { PowerIcon } from '../icons';
import { clearStoredState } from '../storage';
import { useFocusOnOpen } from './useFocusOnOpen';

const Layout = styled.div`
	display: flex;
	gap: 16px;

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
	gap: 6px;
	margin-top: 12px;
`;

type Choice = 'shutDown' | 'restart' | 'reset';

const choices: { value: Choice; label: string }[] = [
	{ value: 'shutDown', label: 'Shut down' },
	{ value: 'restart', label: 'Restart, keeping files and settings' },
	{ value: 'reset', label: 'Reset: erase files and settings, then restart' },
];

interface ShutDownDialogProps {
	open: boolean;
	onClose: () => void;
	onShutDown: () => void;
}

export const ShutDownDialog = ({
	open,
	onClose,
	onShutDown,
}: ShutDownDialogProps) => {
	const [choice, setChoice] = useState<Choice>('shutDown');

	const checked = useFocusOnOpen<HTMLInputElement>(open);

	const confirm = (event: FormEvent) => {
		event.preventDefault();
		onClose();
		if (choice === 'shutDown') {
			onShutDown();
			return;
		}
		if (choice === 'reset') clearStoredState();
		window.location.reload();
	};

	return (
		<Modal open={open} onClose={onClose} title="Shut Down">
			<form onSubmit={confirm}>
				<Layout>
					<PowerIcon />
					<div>
						<p id="shut-down-question">What do you want the desktop to do?</p>
						<RadioGroup
							name="shut-down"
							aria-labelledby="shut-down-question"
							value={choice}
							onChange={(value) => setChoice(value as Choice)}
						>
							{choices.map(({ value, label }) => (
								<Radio
									key={value}
									ref={value === choice ? checked : undefined}
									value={value}
									label={label}
								/>
							))}
						</RadioGroup>
					</div>
				</Layout>
				<Footer>
					<Button type="submit">OK</Button>
					<Button type="button" onClick={onClose}>
						Cancel
					</Button>
				</Footer>
			</form>
		</Modal>
	);
};
