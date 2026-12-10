import { type FormEvent, useState } from 'react';
import { Button, Input, MessageBox, styled } from 'retro-react';
import { resolvePath } from '../../fs/fileSystem';
import { useFileSystem } from '../../fs/FileSystemContext';
import { RunIcon } from '../../icons';
import { type AppProps, AppWindow } from '../../wm/AppWindow';
import { useWindowManager } from '../../wm/WindowManagerContext';
import { type AppId, manifest } from '../manifest';

const Intro = styled.div`
	display: flex;
	align-items: flex-start;
	gap: 12px;
	margin-bottom: 12px;

	svg {
		flex-shrink: 0;
	}

	p {
		margin: 0;
	}
`;

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 12px;
`;

const appNamed = (name: string): AppId | undefined =>
	(Object.keys(manifest) as AppId[]).find(
		(app) => app !== 'run' && manifest[app].name.toLowerCase() === name,
	);

export const Run = ({ win }: AppProps) => {
	const { fs } = useFileSystem();
	const { open, dispatch } = useWindowManager();
	const [command, setCommand] = useState('');
	const [missing, setMissing] = useState<string | null>(null);

	const close = () => dispatch({ type: 'close', id: win.id });

	const run = (event: FormEvent) => {
		event.preventDefault();
		const name = command.trim();
		if (name === '') return;

		const app = appNamed(name.toLowerCase());
		const node = resolvePath(fs, name);
		if (app) {
			open(app);
		} else if (node) {
			open(node.kind === 'folder' ? 'files' : 'notes', node.id);
		} else {
			setMissing(name);
			return;
		}
		close();
	};

	return (
		<AppWindow win={win}>
			<form onSubmit={run}>
				<Intro>
					<RunIcon />
					<p>
						Type the name of a program, folder or document, and the desktop will
						open it for you.
					</p>
				</Intro>
				<Input
					data-autofocus
					label="Open:"
					helperText="For example: calculator, or C:\Documents"
					value={command}
					onChange={(event) => setCommand(event.target.value)}
				/>
				<Footer>
					<Button type="submit">OK</Button>
					<Button type="button" onClick={close}>
						Cancel
					</Button>
				</Footer>
			</form>

			<MessageBox
				open={missing !== null}
				title="Run"
				icon="error"
				onClose={() => setMissing(null)}
			>
				Cannot find &lsquo;{missing}&rsquo;. Check the name and try again.
			</MessageBox>
		</AppWindow>
	);
};
