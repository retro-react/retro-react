import { GroupBox, Select, Slider, styled } from 'retro-react';
import { backgrounds } from '../../settings/settings';
import type { SettingsTabProps } from './Settings';

const Stack = styled.div`
	display: grid;
	gap: 10px;
`;

// A small monitor that shows the colour before it is applied.
const Monitor = styled.div`
	box-sizing: border-box;
	width: 120px;
	height: 84px;
	margin: 0 auto 10px;
	border: 6px solid #c0c0c0;
	outline: 1px solid #000;
	box-shadow:
		inset 1px 1px 0 #000,
		0 0 0 2px #808080;
`;

const SliderLabel = styled.label`
	display: block;
	margin-bottom: 4px;
`;

export const DesktopTab = ({ draft, onChange }: SettingsTabProps) => (
	<Stack>
		<GroupBox label="Background">
			<Monitor style={{ background: draft.background }} aria-hidden="true" />
			<Select
				label="Colour:"
				clearable={false}
				value={draft.background}
				onChange={(event) => onChange({ background: event.target.value })}
			>
				{backgrounds.map(({ name, value }) => (
					<option key={value} value={value}>
						{name}
					</option>
				))}
			</Select>
		</GroupBox>
		<GroupBox label="Icons">
			<SliderLabel htmlFor="icon-spacing">Spacing:</SliderLabel>
			<Slider
				id="icon-spacing"
				min={4}
				max={36}
				step={4}
				showTicks
				showTooltip={false}
				marks={{ 4: 'Tight', 36: 'Loose' }}
				value={draft.iconSpacing}
				onChange={(iconSpacing) => onChange({ iconSpacing })}
			/>
		</GroupBox>
	</Stack>
);
