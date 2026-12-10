import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modal } from '../../modal';
import { Text } from '../../text';
import { Popover, PopoverButton, PopoverContent } from '../index';

const meta: Meta<typeof Popover> = {
	title: 'Menus and dialogs/Popover',
	id: 'components-popover',
	component: Popover,
	parameters: {
		docs: {
			description: {
				component:
					'A Windows 95-styled popover that renders its content in a portal. Compose with `PopoverButton` and `PopoverContent`.',
			},
		},
		backgrounds: {
			default: 'win31',
			values: [{ name: 'win31', value: '#C0C0C0' }],
		},
	},
	argTypes: {
		position: {
			options: ['top', 'right', 'bottom', 'left'],
			control: { type: 'radio' },
			description: 'Where the content opens relative to the trigger.',
		},
		closeOnClickOutside: {
			control: { type: 'boolean' },
			description: 'Dismiss the popover when clicking outside.',
		},
		isOpen: {
			description:
				'Optional. When provided, the popover becomes controlled, pair with `onOpenChange`.',
		},
	},
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
	args: {
		position: 'bottom',
		closeOnClickOutside: true,
	},
	render: (args) => (
		<div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
			<Popover {...args}>
				<PopoverButton>Open Popover</PopoverButton>
				<PopoverContent>
					<Text
						variant="paragraph"
						sx={{ margin: 0, fontSize: '11px', lineHeight: 1.3 }}
					>
						This popover renders in a portal.
					</Text>
				</PopoverContent>
			</Popover>
		</div>
	),
};

export const Positions: Story = {
	render: () => (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(2, 1fr)',
				gap: 80,
				padding: 80,
				justifyItems: 'center',
			}}
		>
			{(['top', 'right', 'bottom', 'left'] as const).map((position) => (
				<Popover key={position} position={position}>
					<PopoverButton>{position}</PopoverButton>
					<PopoverContent>
						<Text sx={{ margin: 0, fontSize: '11px' }}>
							Position: {position}
						</Text>
					</PopoverContent>
				</Popover>
			))}
		</div>
	),
};

export const DefaultOpen: Story = {
	parameters: {
		docs: {
			description: {
				story: '`defaultOpen` shows the content on first render.',
			},
		},
	},
	render: () => (
		<div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
			<Popover defaultOpen>
				<PopoverButton>Open Popover</PopoverButton>
				<PopoverContent>
					<Text sx={{ margin: 0, fontSize: '11px' }}>Open from the start.</Text>
				</PopoverContent>
			</Popover>
		</div>
	),
};

const ControlledPopover = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div style={{ display: 'flex', gap: 16, padding: 80 }}>
			<Popover isOpen={isOpen} onOpenChange={setIsOpen}>
				<PopoverButton>Toggle</PopoverButton>
				<PopoverContent>
					<Text sx={{ margin: 0, fontSize: '11px' }}>
						The parent holds the open state.
					</Text>
				</PopoverContent>
			</Popover>
			<span style={{ fontFamily: 'sans-serif', fontSize: 12 }}>
				isOpen: {String(isOpen)}
			</span>
		</div>
	);
};

export const Controlled: Story = {
	parameters: {
		docs: {
			description: {
				story: 'Pass `isOpen` and `onOpenChange` to control the popover.',
			},
		},
	},
	render: () => <ControlledPopover />,
};

const PopoverInModal = () => {
	const [open, setOpen] = useState(true);
	return (
		<div style={{ padding: 40 }}>
			<button type="button" onClick={() => setOpen(true)}>
				Open dialog
			</button>
			<Modal open={open} onClose={() => setOpen(false)} title="Settings">
				<Popover position="top">
					<PopoverButton>More</PopoverButton>
					<PopoverContent>
						<Text sx={{ margin: 0, fontSize: '11px' }}>
							Escape closes this popover first, then the dialog.
						</Text>
					</PopoverContent>
				</Popover>
			</Modal>
		</div>
	);
};

export const InsideModal: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'A popover opened from a Modal is drawn above it. The first Escape closes the popover and the second one closes the dialog.',
			},
		},
	},
	render: () => <PopoverInModal />,
};
