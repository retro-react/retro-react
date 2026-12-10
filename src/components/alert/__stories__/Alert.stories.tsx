import { Meta, StoryFn } from '@storybook/react-vite';
import { useState } from 'react';
import { Flex } from 'theme-ui';
import { Alert } from '../index';

export default {
	title: 'Data and feedback/Alert',
	id: 'components-alert',
	component: Alert,
	argTypes: {
		color: {
			control: { type: 'select' },
			options: ['primary', 'secondary', 'success', 'warn', 'error'],
			description: 'Semantic color of the alert.',
		},
		title: {
			control: 'text',
			description: 'Alert heading text.',
		},
		showCloseButton: {
			control: 'boolean',
			description: 'Renders a close button in the top-right corner.',
		},
		open: {
			control: 'boolean',
			description:
				'If provided, the Alert renders into a Portal positioned via `position`. Leave undefined for inline rendering.',
		},
		position: {
			control: { type: 'select' },
			options: ['bottom-left', 'bottom-right', 'top-left', 'top-right'],
			description: 'Portal position when `open` is set.',
		},
		onClose: { control: false },
	},
} as Meta<typeof Alert>;

const Template: StoryFn<typeof Alert> = (args) => <Alert {...args} />;

export const Default = Template.bind({});
Default.args = {
	color: 'success',
	title: 'Account created',
	showCloseButton: true,
	children: 'Your account has been created successfully.',
};

export const Variants: StoryFn<typeof Alert> = () => (
	<Flex sx={{ flexDirection: 'column', gap: '1rem', width: '320px' }}>
		<Alert color="primary" title="Information">
			A new update is available for download.
		</Alert>
		<Alert color="success" title="Success">
			Your changes have been saved.
		</Alert>
		<Alert color="warn" title="Warning">
			Your session will expire in 5 minutes.
		</Alert>
		<Alert color="error" title="Error">
			Unable to connect to the server.
		</Alert>
	</Flex>
);

export const Dismissible = Template.bind({});
Dismissible.args = {
	color: 'warn',
	title: 'Unsaved changes',
	showCloseButton: true,
	children:
		'You have unsaved changes. They will be lost if you leave this page.',
};

export const Floating: StoryFn<typeof Alert> = (args) => {
	const [open, setOpen] = useState(true);
	return (
		<>
			<button type="button" onClick={() => setOpen(true)}>
				Show alert
			</button>
			<Alert
				{...args}
				open={open}
				showCloseButton
				onClose={() => setOpen(false)}
			/>
		</>
	);
};
Floating.args = {
	color: 'primary',
	position: 'bottom-right',
	title: 'Download complete',
	children: 'setup.exe was saved to C:\\Downloads.',
};
Floating.parameters = {
	docs: {
		description: {
			story:
				'With `open`, the Alert renders in a Portal at `position`. It does not close itself: set `open` to false from `onClose`.',
		},
	},
};
