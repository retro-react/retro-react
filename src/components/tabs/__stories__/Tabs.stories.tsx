import { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Tab, TabContent, Tabs } from '../index';

const meta: Meta<typeof Tabs> = {
	title: 'App chrome/Tabs',
	id: 'components-tabs',
	component: Tabs,
	argTypes: {
		children: { control: false },
		defaultActiveTabLabel: {
			description: 'Label of the tab selected initially in uncontrolled mode.',
		},
		activeTabLabel: {
			description: 'Currently selected tab label when used in controlled mode.',
		},
		onTabChange: {
			description: 'Called with the new label whenever the active tab changes.',
		},
	},
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
	args: {
		defaultActiveTabLabel: 'general',
	},
	render: (args) => (
		<Tabs {...args}>
			<Tab label="general">General</Tab>
			<Tab label="advanced">Advanced</Tab>
			<Tab label="about">About</Tab>
			<TabContent label="general">
				Configure the basic settings for your application here.
			</TabContent>
			<TabContent label="advanced">
				Fine-tune performance, caching and experimental flags.
			</TabContent>
			<TabContent label="about">
				retro-react v1.0, a React component library with a 90s flair.
			</TabContent>
		</Tabs>
	),
};

const ControlledTabs = () => {
	const [active, setActive] = useState('display');
	return (
		<div>
			<Tabs activeTabLabel={active} onTabChange={setActive}>
				<Tab label="display">Display</Tab>
				<Tab label="sound">Sound</Tab>
				<Tab label="network">Network</Tab>
				<TabContent label="display">Screen resolution and colours.</TabContent>
				<TabContent label="sound">Volume and system sounds.</TabContent>
				<TabContent label="network">Dial-up and LAN settings.</TabContent>
			</Tabs>
			<p style={{ fontFamily: 'sans-serif', fontSize: 12 }}>
				Active tab: {active}{' '}
				<button type="button" onClick={() => setActive('network')}>
					Go to Network
				</button>
			</p>
		</div>
	);
};

export const Controlled: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The parent owns the active tab through `activeTabLabel` and `onTabChange`.',
			},
		},
	},
	render: () => <ControlledTabs />,
};

export const WithClickHandler: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'A `Tab` `onClick` runs before the tab is activated. Calling `event.preventDefault()` keeps the current tab, as the Locked tab does here.',
			},
		},
	},
	render: () => (
		<Tabs>
			<Tab label="open">Open</Tab>
			<Tab label="locked" onClick={(event) => event.preventDefault()}>
				Locked
			</Tab>
			<TabContent label="open">This tab can be selected.</TabContent>
			<TabContent label="locked">This content is never shown.</TabContent>
		</Tabs>
	),
};

const pages = [
	{ label: 'General', body: 'System: retro-react 2.1' },
	{ label: 'Device Manager', body: 'View devices by type.' },
	{ label: 'Performance', body: 'Your system is configured for best speed.' },
];

export const FromAnArray: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Tabs built with `.map()`, mixed with a fragment. Arrays and fragments of `Tab` and `TabContent` are flattened.',
			},
		},
	},
	render: () => (
		<Tabs>
			{pages.map((page) => (
				<Tab key={page.label} label={page.label}>
					{page.label}
				</Tab>
			))}
			{pages.map((page) => (
				<TabContent key={page.label} label={page.label}>
					{page.body}
				</TabContent>
			))}
		</Tabs>
	),
};
