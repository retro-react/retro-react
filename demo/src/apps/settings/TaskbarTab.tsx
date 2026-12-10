import { useState } from 'react';
import { Checkbox, GroupBox, Radio, RadioGroup, styled } from 'retro-react';
import { formatClock, type Settings } from '../../settings/settings';
import type { SettingsTabProps } from './Settings';

const Stack = styled.div`
	display: grid;
	gap: 8px;
`;

const Preview = styled.div`
	padding: 4px 8px;
	text-align: right;
`;

export const TaskbarTab = ({ draft, onChange }: SettingsTabProps) => {
	// Read once so the preview does not change between renders.
	const [now] = useState(() => Date.now());

	return (
		<Stack>
			<GroupBox label="Clock">
				<Stack>
					<Checkbox
						label="Show the clock"
						checked={draft.showClock}
						onChange={(event) => onChange({ showClock: event.target.checked })}
					/>
					<Checkbox
						label="Show the date next to the time"
						disabled={!draft.showClock}
						checked={draft.showDate}
						onChange={(event) => onChange({ showDate: event.target.checked })}
					/>
				</Stack>
			</GroupBox>
			<GroupBox label="Time format" disabled={!draft.showClock}>
				<RadioGroup
					name="clock-format"
					aria-label="Time format"
					value={draft.clockFormat}
					onChange={(value) =>
						onChange({ clockFormat: value as Settings['clockFormat'] })
					}
				>
					<Radio value="12" label="12-hour, with AM and PM" />
					<Radio value="24" label="24-hour" />
				</RadioGroup>
			</GroupBox>
			{draft.showClock && (
				<Preview>
					Preview: {formatClock(new Date(now + draft.clockOffset), draft)}
				</Preview>
			)}
		</Stack>
	);
};
