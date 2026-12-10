'use client';

import { useState } from 'react';
import { Button, MessageBox } from 'retro-react';

// State and event handlers need a Client Component. The retro-react
// components used inside it need nothing special.
export function AboutButton() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setOpen(true)}>About</Button>
			<MessageBox
				open={open}
				title="About"
				icon="info"
				onClose={() => setOpen(false)}
			>
				This button is a Client Component.
			</MessageBox>
		</>
	);
}
