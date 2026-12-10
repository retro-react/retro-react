import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef } from 'react';
import { DocumentUpload } from '../index';

const meta: Meta<typeof DocumentUpload> = {
	title: 'Form controls/DocumentUpload',
	id: 'forms-documentupload',
	component: DocumentUpload,
	decorators: [
		(Story) => (
			<div style={{ background: '#c0c0c0', padding: 16 }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		color: {
			control: { type: 'select' },
			options: [
				'primary',
				'secondary',
				'success',
				'error',
				'warn',
				'greyscale',
				'greyscale-dark',
			],
			description:
				'Color of the dotted rectangle shown while a file is dragged over the well.',
		},
		accept: {
			description:
				'Comma-separated list of accepted file types, e.g. ".pdf,.png,image/*".',
		},
		isUploading: {
			description:
				'When true, replaces the prompt with an indeterminate progress bar.',
		},
		onChange: {
			description: 'Fired with the selected `File` (or `null` when cleared).',
		},
	},
};

export default meta;
type Story = StoryObj<typeof DocumentUpload>;

export const Default: Story = {
	args: {
		color: 'primary',
		accept: '.pdf,.png,.jpg,.doc,.docx',
	},
};

export const Uploading: Story = {
	args: {
		color: 'primary',
		isUploading: true,
	},
};

export const Colors: Story = {
	render: () => (
		<div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr' }}>
			<DocumentUpload color="primary" />
			<DocumentUpload color="success" />
			<DocumentUpload color="warn" />
			<DocumentUpload color="error" />
		</div>
	),
};

export const Disabled: Story = {
	args: {
		color: 'primary',
		disabled: true,
	},
};

export const WithFile: Story = {
	render: (args) => {
		const ref = useRef<HTMLInputElement>(null);
		// Picks a file the way a user would, so the selected state shows.
		useEffect(() => {
			const input = ref.current;
			if (!input) return;
			const transfer = new DataTransfer();
			transfer.items.add(
				new File(['hello'], 'readme.txt', {
					type: 'text/plain',
					lastModified: new Date(1998, 5, 25).getTime(),
				}),
			);
			input.files = transfer.files;
			input.dispatchEvent(new Event('change', { bubbles: true }));
		}, []);
		return <DocumentUpload ref={ref} {...args} />;
	},
};
