import { type FormEvent, useState } from 'react';
import { Button, Input, Modal, styled } from 'retro-react';
import type { FsNode } from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';
import { useFocusOnOpen } from '../../shell/useFocusOnOpen';

const Form = styled.form`
	display: grid;
	gap: 12px;
	width: 280px;
	max-width: 100%;
`;

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
`;

interface RenameDialogProps {
	node: FsNode;
	onClose: () => void;
}

export const RenameDialog = ({ node, onClose }: RenameDialogProps) => {
	const { rename } = useFileSystem();
	const [name, setName] = useState(node.name);
	const [error, setError] = useState<string | null>(null);
	const field = useFocusOnOpen<HTMLInputElement>();

	const submit = (event: FormEvent) => {
		event.preventDefault();
		const result = rename(node.id, name);
		if (result.ok) onClose();
		else setError(result.error);
	};

	return (
		<Modal open onClose={onClose} title="Rename">
			<Form onSubmit={submit}>
				<Input
					ref={field}
					label={`New name for '${node.name}':`}
					value={name}
					error={error !== null}
					helperText={error ?? undefined}
					onFocus={(event) => event.target.select()}
					onChange={(event) => {
						setName(event.target.value);
						setError(null);
					}}
				/>
				<Footer>
					<Button type="submit">OK</Button>
					<Button type="button" onClick={onClose}>
						Cancel
					</Button>
				</Footer>
			</Form>
		</Modal>
	);
};
