import { useState } from 'react';
import {
	ContextMenu,
	DesktopIcon,
	MenuItem,
	MenuSeparator,
	styled,
} from 'retro-react';
import { type AppId, manifest, programs } from '../apps/manifest';
import { registry } from '../apps/registry';
import { resolvePath } from '../fs/fileSystem';
import { useFileSystem } from '../fs/FileSystemContext';
import { README_PATH } from '../fs/seed';
import { ComputerIcon, DocumentIcon } from '../icons';
import { useSettings } from '../settings/SettingsContext';
import { TASKBAR_HEIGHT } from '../wm/AppWindow';
import { useWindowManager } from '../wm/WindowManagerContext';
import { AboutDialog } from './AboutDialog';
import { DesktopTaskbar } from './DesktopTaskbar';
import { PowerOff } from './PowerOff';
import { ShutDownDialog } from './ShutDownDialog';

const Screen = styled.div`
	position: fixed;
	inset: 0;
	overflow: hidden;
`;

// Windows are children of this element and cannot be dragged out of it.
const WorkArea = styled.div`
	position: absolute;
	inset: 0 0 ${TASKBAR_HEIGHT}px 0;
`;

const Icons = styled.div`
	display: flex;
	flex-direction: column;
	flex-wrap: wrap;
	align-content: flex-start;
	box-sizing: border-box;
	height: 100%;
	padding: 12px 8px;
`;

const desktopIcons: AppId[] = [...programs, 'settings'];

export const Desktop = () => {
	const { state, open } = useWindowManager();
	const { settings } = useSettings();
	const { fs } = useFileSystem();
	const [dialog, setDialog] = useState<'about' | 'shutDown' | null>(null);
	const [poweredOff, setPoweredOff] = useState(false);

	if (poweredOff) return <PowerOff onStart={() => setPoweredOff(false)} />;

	const readme = resolvePath(fs, README_PATH);
	const closeDialog = () => setDialog(null);

	return (
		<Screen style={{ background: settings.background }}>
			<WorkArea>
				<ContextMenu
					menuLabel="Desktop"
					sx={{ position: 'absolute', inset: 0 }}
					menu={
						<>
							<MenuItem onClick={() => open('settings')}>Settings</MenuItem>
							<MenuItem onClick={() => open('run')}>Run...</MenuItem>
							<MenuSeparator />
							<MenuItem onClick={() => setDialog('about')}>
								About this desktop
							</MenuItem>
						</>
					}
				>
					<Icons style={{ gap: settings.iconSpacing }}>
						{desktopIcons.map((app) => {
							const { name, icon: Icon } = manifest[app];
							return (
								<DesktopIcon
									key={app}
									icon={<Icon />}
									label={name}
									onOpen={() => open(app)}
								/>
							);
						})}
						{readme && (
							<DesktopIcon
								icon={<DocumentIcon />}
								label={readme.name}
								onOpen={() => open('notes', readme.id)}
							/>
						)}
					</Icons>
				</ContextMenu>

				{state.windows.map((win) => {
					const App = registry[win.app];
					return <App key={win.id} win={win} />;
				})}
			</WorkArea>

			<DesktopTaskbar onShutDown={() => setDialog('shutDown')} />

			<AboutDialog
				open={dialog === 'about'}
				onClose={closeDialog}
				name="The desktop"
				icon={ComputerIcon}
			/>
			<ShutDownDialog
				open={dialog === 'shutDown'}
				onClose={closeDialog}
				onShutDown={() => setPoweredOff(true)}
			/>
		</Screen>
	);
};
