import { useState } from 'react';
import { Button, styled, Tab, TabContent, Tabs } from 'retro-react';
import type { Settings as SettingsValues } from '../../settings/settings';
import { useSettings } from '../../settings/SettingsContext';
import { type AppProps, AppWindow } from '../../wm/AppWindow';
import { useWindowManager } from '../../wm/WindowManagerContext';
import { AppearanceTab } from './AppearanceTab';
import { DateTimeTab } from './DateTimeTab';
import { DesktopTab } from './DesktopTab';
import { TaskbarTab } from './TaskbarTab';

/** What each tab of the property sheet gets. */
export interface SettingsTabProps {
	/** The values as edited so far. They take effect on OK or Apply. */
	draft: SettingsValues;
	onChange: (patch: Partial<SettingsValues>) => void;
}

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 8px;
`;

// Tall enough for the tallest tab, so the sheet keeps its size.
const panel = { minHeight: 290 };

export const Settings = ({ win }: AppProps) => {
	const { settings, setSettings } = useSettings();
	const { dispatch } = useWindowManager();
	const [draft, setDraft] = useState(settings);

	const changed = (Object.keys(draft) as (keyof SettingsValues)[]).some(
		(key) => draft[key] !== settings[key],
	);
	const onChange = (patch: Partial<SettingsValues>) =>
		setDraft((current) => ({ ...current, ...patch }));
	const close = () => dispatch({ type: 'close', id: win.id });

	return (
		<AppWindow win={win}>
			{/* Written out one by one: the type of Tabs' children does not take
			    the arrays that map() makes. */}
			<Tabs>
				<Tab label="Desktop" data-autofocus>
					Desktop
				</Tab>
				<Tab label="Appearance">Appearance</Tab>
				<Tab label="Taskbar">Taskbar</Tab>
				<Tab label="Date & Time">Date &amp; Time</Tab>
				<TabContent label="Desktop" sx={panel}>
					<DesktopTab draft={draft} onChange={onChange} />
				</TabContent>
				<TabContent label="Appearance" sx={panel}>
					<AppearanceTab draft={draft} onChange={onChange} />
				</TabContent>
				<TabContent label="Taskbar" sx={panel}>
					<TaskbarTab draft={draft} onChange={onChange} />
				</TabContent>
				<TabContent label="Date & Time" sx={panel}>
					<DateTimeTab draft={draft} onChange={onChange} />
				</TabContent>
			</Tabs>
			<Footer>
				<Button
					onClick={() => {
						setSettings(draft);
						close();
					}}
				>
					OK
				</Button>
				<Button onClick={close}>Cancel</Button>
				<Button disabled={!changed} onClick={() => setSettings(draft)}>
					Apply
				</Button>
			</Footer>
		</AppWindow>
	);
};
