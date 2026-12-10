import { FileSystemProvider } from './fs/FileSystemContext';
import { SettingsProvider } from './settings/SettingsContext';
import { Desktop } from './shell/Desktop';
import { firstRunWindows } from './shell/firstRun';
import { WindowManagerProvider } from './wm/WindowManagerContext';

export const App = () => (
	<SettingsProvider>
		<FileSystemProvider>
			<WindowManagerProvider initial={firstRunWindows}>
				<Desktop />
			</WindowManagerProvider>
		</FileSystemProvider>
	</SettingsProvider>
);
