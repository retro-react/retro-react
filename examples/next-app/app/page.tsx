import { Checkbox, GroupBox, Input, Text, Window } from 'retro-react';
import { AboutButton } from './about-button';

// A Server Component. It imports retro-react directly and has no
// "use client" of its own.
export default function Page() {
	return (
		<Window title="Server Component" sx={{ width: 360 }}>
			<Text>This window was rendered on the server.</Text>
			<GroupBox label="Options">
				<Input label="Name:" defaultValue="Guest" />
				<Checkbox label="Show hidden files" />
			</GroupBox>
			<AboutButton />
		</Window>
	);
}
