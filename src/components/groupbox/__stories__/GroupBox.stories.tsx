import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../button';
import { Input } from '../../input';
import { GroupBox } from '../index';

const meta: Meta<typeof GroupBox> = {
	title: 'Form controls/GroupBox',
	id: 'components-groupbox',
	component: GroupBox,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16, width: 320 }}>
				<Story />
			</div>
		),
	],
};
export default meta;
type Story = StoryObj<typeof GroupBox>;

const Fields = () => (
	<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
		<Input variant="classic" size="small" label="User name" />
		<Input variant="classic" size="small" label="Workgroup" />
		<div>
			<Button variant="secondary" size="small" type="button">
				Change...
			</Button>
		</div>
	</div>
);

export const Default: Story = {
	args: { label: 'Identification' },
	render: (args) => (
		<GroupBox {...args}>
			<Fields />
		</GroupBox>
	),
};

export const Disabled: Story = {
	args: { label: 'Identification', disabled: true },
	render: (args) => (
		<GroupBox {...args}>
			<Fields />
		</GroupBox>
	),
};

export const WithoutLabel: Story = {
	render: (args) => (
		<GroupBox {...args}>
			<Fields />
		</GroupBox>
	),
};
