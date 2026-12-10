import { useEffect, useRef } from 'react';
import {
	StartMenu,
	StartMenuItem,
	StartMenuSeparator,
	Taskbar,
	TaskbarButton,
	TaskbarClock,
	TaskbarTray,
} from 'retro-react';
import { manifest, programs } from '../apps/manifest';
import { BookIcon, PowerIcon } from '../icons';
import { formatClock } from '../settings/settings';
import { useSettings } from '../settings/SettingsContext';
import { useWindowTitle } from '../wm/useWindowTitle';
import type { WindowState } from '../wm/windowManager';
import { useWindowManager } from '../wm/WindowManagerContext';

const DOCS_URL = 'https://retro-react.github.io/retro-react/';

const WindowButton = ({ win }: { win: WindowState }) => {
	const { activeId, dispatch } = useWindowManager();
	const title = useWindowTitle(win);
	const Icon = manifest[win.app].icon;
	const active = activeId === win.id;

	return (
		<TaskbarButton
			icon={<Icon size={16} />}
			active={active}
			// As on the original taskbar: the active window's button minimizes it.
			onClick={() =>
				dispatch({ type: active ? 'minimize' : 'focus', id: win.id })
			}
		>
			{title}
		</TaskbarButton>
	);
};

export const DesktopTaskbar = ({ onShutDown }: { onShutDown: () => void }) => {
	const { state, open } = useWindowManager();
	const { settings } = useSettings();
	const startMenu = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Ctrl+Escape stands in for the Start key, which the real operating
		// system keeps. Pressing the button also moves focus into the menu.
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.ctrlKey && event.key === 'Escape') {
				startMenu.current?.querySelector('button')?.click();
			}
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, []);

	const { settings: settingsApp, run } = manifest;

	return (
		<Taskbar position="absolute" data-testid="taskbar">
			<StartMenu ref={startMenu} banner="retro-react">
				{programs.map((app) => {
					const { name, icon: Icon } = manifest[app];
					return (
						<StartMenuItem key={app} icon={<Icon />} onClick={() => open(app)}>
							{name}
						</StartMenuItem>
					);
				})}
				<StartMenuSeparator />
				<StartMenuItem
					icon={<BookIcon />}
					onClick={() => window.open(DOCS_URL, '_blank', 'noopener')}
				>
					Documentation
				</StartMenuItem>
				<StartMenuItem
					icon={<settingsApp.icon />}
					onClick={() => open('settings')}
				>
					Settings
				</StartMenuItem>
				<StartMenuItem icon={<run.icon />} onClick={() => open('run')}>
					Run...
				</StartMenuItem>
				<StartMenuSeparator />
				<StartMenuItem icon={<PowerIcon />} onClick={onShutDown}>
					Shut Down...
				</StartMenuItem>
			</StartMenu>
			{state.windows.map((win) => (
				<WindowButton key={win.id} win={win} />
			))}
			{settings.showClock && (
				<TaskbarTray>
					<TaskbarClock
						format={(date) =>
							formatClock(
								new Date(date.getTime() + settings.clockOffset),
								settings,
							)
						}
					/>
				</TaskbarTray>
			)}
		</Taskbar>
	);
};
