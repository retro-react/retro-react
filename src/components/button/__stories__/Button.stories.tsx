import { Meta, StoryFn } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import { Button } from '../index';

export default {
	title: 'Form controls/Button',
	id: 'components-button',
	component: Button,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: [
				'secondary',
				'primary',
				'success',
				'warning',
				'error',
				'outline',
				'flat',
			],
			description: 'Visual style of the button.',
		},
		size: {
			control: { type: 'radio' },
			options: ['small', 'medium', 'large'],
			description: 'Size of the button.',
		},
		disabled: {
			control: 'boolean',
			description: 'Disables interaction and applies a muted style.',
		},
		disableClickEffect: {
			control: 'boolean',
			description: 'Turns off the pressed look while the button is held.',
		},
		children: {
			control: 'text',
			description: 'Button label.',
		},
	},
} as Meta<typeof Button>;

const Template: StoryFn<typeof Button> = (args) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
	children: 'Save',
	variant: 'secondary',
	size: 'medium',
	onClick: action('clicked'),
};

export const Variants: StoryFn<typeof Button> = () => (
	<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
		<Button variant="secondary">Secondary</Button>
		<Button variant="primary">Primary</Button>
		<Button variant="success">Success</Button>
		<Button variant="warning">Warning</Button>
		<Button variant="error">Error</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="flat">Flat</Button>
	</div>
);

export const Sizes: StoryFn<typeof Button> = () => (
	<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
		<Button size="small">Small</Button>
		<Button size="medium">Medium</Button>
		<Button size="large">Large</Button>
	</div>
);

export const Disabled: StoryFn<typeof Button> = () => (
	<div style={{ display: 'flex', gap: 8 }}>
		<Button disabled>Secondary</Button>
		<Button variant="primary" disabled>
			Primary
		</Button>
		<Button variant="outline" disabled>
			Outline
		</Button>
		<Button variant="flat" disabled>
			Flat
		</Button>
	</div>
);

export const Loading: StoryFn<typeof Button> = () => (
	<div style={{ display: 'flex', gap: 8 }}>
		<Button variant="secondary" aria-busy="true">
			Saving
		</Button>
		<Button variant="primary" aria-busy="true">
			Copying
		</Button>
	</div>
);
Loading.parameters = {
	docs: {
		description: {
			story:
				'Set `aria-busy` to show the animated dots. The animation stops under `prefers-reduced-motion`.',
		},
	},
};
