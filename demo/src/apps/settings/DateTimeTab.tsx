import { useState } from 'react';
import { Button, DatePicker, GroupBox, NumberInput, styled } from 'retro-react';
import { offsetForDay, offsetForTime } from '../../settings/settings';
import type { SettingsTabProps } from './Settings';

const Columns = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
`;

const Time = styled.div`
	display: grid;
	gap: 8px;
`;

const Note = styled.p`
	margin: 8px 0 0;
`;

export const DateTimeTab = ({ draft, onChange }: SettingsTabProps) => {
	// The real time when the tab opened. Offsets are measured from it.
	const [now] = useState(() => Date.now());
	const shown = new Date(now + draft.clockOffset);

	const setTime = (hours: number, minutes: number) =>
		onChange({
			clockOffset: offsetForTime(draft.clockOffset, now, hours, minutes),
		});

	return (
		<>
			<Columns>
				<GroupBox label="Date">
					<DatePicker
						value={shown}
						onChange={(day) =>
							day &&
							onChange({
								clockOffset: offsetForDay(draft.clockOffset, now, day),
							})
						}
					/>
				</GroupBox>
				<GroupBox label="Time">
					<Time>
						<NumberInput
							label="Hour:"
							min={0}
							max={23}
							value={shown.getHours()}
							onChange={(hours) => setTime(hours ?? 0, shown.getMinutes())}
						/>
						<NumberInput
							label="Minute:"
							min={0}
							max={59}
							value={shown.getMinutes()}
							onChange={(minutes) => setTime(shown.getHours(), minutes ?? 0)}
						/>
						<Button
							disabled={draft.clockOffset === 0}
							onClick={() => onChange({ clockOffset: 0 })}
						>
							Reset
						</Button>
					</Time>
				</GroupBox>
			</Columns>
			<Note>
				This sets the desktop&apos;s clock only. Your computer keeps its own
				time.
			</Note>
		</>
	);
};
