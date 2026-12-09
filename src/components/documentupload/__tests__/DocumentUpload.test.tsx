import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { DocumentUpload } from '../DocumentUpload';

describe('DocumentUpload', () => {
	it('keeps the file input reachable by keyboard', async () => {
		render(<DocumentUpload />);
		const input = screen.getByLabelText(/Click to browse/);
		expect(input).toBeVisible();
		await userEvent.tab();
		expect(input).toHaveFocus();
	});

	it('ignores drag and drop when disabled', () => {
		const onChange = vi.fn();
		render(<DocumentUpload disabled onChange={onChange} />);
		const zone = screen.getByText('Click to browse');
		const file = new File(['x'], 'x.txt', { type: 'text/plain' });

		fireEvent.dragOver(zone, { dataTransfer: { files: [file] } });
		expect(screen.queryByText('Drop file here')).toBeNull();

		fireEvent.drop(zone, { dataTransfer: { files: [file] } });
		expect(onChange).not.toHaveBeenCalled();
		expect(screen.queryByText('x.txt')).toBeNull();
	});

	it('shows indeterminate progress without a made-up percentage', () => {
		render(<DocumentUpload isUploading />);
		const bar = screen.getByRole('progressbar', { name: 'Uploading' });
		expect(bar).not.toHaveAttribute('aria-valuenow');
		expect(bar).not.toHaveTextContent('%');
	});
});

describe('DocumentUpload file handling', () => {
	const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });

	it('shows a picked file and reports it', async () => {
		const onChange = vi.fn();
		render(<DocumentUpload onChange={onChange} />);
		await userEvent.upload(screen.getByLabelText(/Click to browse/), file);
		expect(onChange).toHaveBeenCalledWith(file);
		expect(screen.getByText('notes.txt')).toBeInTheDocument();
		expect(screen.getByText('[TXT]')).toBeInTheDocument();
		expect(screen.getByText('5 bytes')).toBeInTheDocument();
	});

	it('removes the file, reports null and keeps focus in the field', async () => {
		const onChange = vi.fn();
		const ref = createRef<HTMLInputElement>();
		render(<DocumentUpload ref={ref} onChange={onChange} />);
		await userEvent.upload(screen.getByLabelText(/Click to browse/), file);
		await userEvent.click(screen.getByRole('button', { name: 'Remove file' }));
		expect(onChange).toHaveBeenLastCalledWith(null);
		expect(screen.queryByText('notes.txt')).not.toBeInTheDocument();
		expect(screen.getByText('Click to browse')).toBeInTheDocument();
		expect(ref.current).toHaveFocus();
		expect(ref.current?.files).toHaveLength(0);
	});

	it('shows the drop hint while a file is dragged over', () => {
		render(<DocumentUpload />);
		fireEvent.dragOver(screen.getByText('Click to browse'), {
			dataTransfer: { files: [file] },
		});
		expect(screen.getByText('Drop file here')).toBeInTheDocument();
		fireEvent.dragLeave(screen.getByText('Drop file here'));
		expect(screen.getByText('Click to browse')).toBeInTheDocument();
	});

	it('shows sizes past a gigabyte in GB', async () => {
		const huge = new File(['x'], 'backup.zip', { type: 'application/zip' });
		Object.defineProperty(huge, 'size', { value: 2 * 1024 ** 4 });
		render(<DocumentUpload />);
		await userEvent.upload(screen.getByLabelText(/Click to browse/), huge);
		expect(screen.getByText('2048 GB')).toBeInTheDocument();
	});

	it('forwards the ref, id and extra props to the file input', () => {
		const ref = createRef<HTMLInputElement>();
		const { container } = render(
			<DocumentUpload
				ref={ref}
				id="doc"
				name="attachment"
				accept=".pdf"
				className="mine"
			/>,
		);
		expect(ref.current).toHaveAttribute('type', 'file');
		expect(ref.current).toHaveAttribute('id', 'doc');
		expect(ref.current).toHaveAttribute('name', 'attachment');
		expect(ref.current).toHaveAttribute('accept', '.pdf');
		// eslint-disable-next-line testing-library/no-node-access
		expect(container.firstChild).toHaveClass('document-upload-root', 'mine');
	});
});
