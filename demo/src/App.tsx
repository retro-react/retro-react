import type { ReactNode } from 'react';
import { WindowManager } from 'retro-react';
import { FileSystemProvider } from './fs/FileSystemContext';
import { SettingsProvider } from './settings/SettingsContext';
import { Desktop } from './shell/Desktop';
import { firstRunWindows } from './shell/firstRun';
import { usePersistentState } from './storage';
import type { AppWindowData } from './wm/openApp';

/** The library's window manager, with its state kept across reloads. */
const SavedWindows = ({ children }: { children: ReactNode }) => {
	const [state, setState] = usePersistentState(
		'window-manager',
		firstRunWindows,
	);
	return (
		<WindowManager<AppWindowData> state={state} onStateChange={setState}>
			{children}
		</WindowManager>
	);
};

export const App = () => (
	<SettingsProvider>
		<FileSystemProvider>
			<SavedWindows>
				<Desktop />
			</SavedWindows>
		</FileSystemProvider>
	</SettingsProvider>
);
