import { GroupBox, Select } from 'retro-react';
import { colorSchemes } from '../../colorScheme';
import type { SettingsTabProps } from './Settings';

export const AppearanceTab = ({ draft, onChange }: SettingsTabProps) => (
	<GroupBox label="Colour scheme">
		<Select
			label="Scheme:"
			clearable={false}
			value={draft.colorScheme}
			onChange={(event) => onChange({ colorScheme: event.target.value })}
		>
			{colorSchemes.map((name) => (
				<option key={name} value={name}>
					{name}
				</option>
			))}
		</Select>
		<p>
			The scheme sets the colours of windows, buttons and title bars. More
			schemes are listed here as they are installed.
		</p>
	</GroupBox>
);
