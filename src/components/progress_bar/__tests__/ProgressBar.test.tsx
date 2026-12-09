import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { ProgressBar } from '../ProgressBar';

describe('ProgressBar', () => {
	it('names the progressbar itself with aria-label', () => {
		render(<ProgressBar value={40} aria-label="Upload" />);
		expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute(
			'aria-valuenow',
			'40',
		);
	});

	it.each([
		[150, '100'],
		[-20, '0'],
	])('clamps aria-valuenow for %s', (value, expected) => {
		render(<ProgressBar value={value} />);
		expect(screen.getByRole('progressbar')).toHaveAttribute(
			'aria-valuenow',
			expected,
		);
	});
});

describe('ProgressBar prop routing', () => {
	it('starts at 0 with a fixed 0 to 100 range', () => {
		render(<ProgressBar />);
		const bar = screen.getByRole('progressbar');
		expect(bar).toHaveAttribute('aria-valuenow', '0');
		expect(bar).toHaveAttribute('aria-valuemin', '0');
		expect(bar).toHaveAttribute('aria-valuemax', '100');
	});

	it('puts ref, className and rest on the wrapper and id on the bar', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<ProgressBar
				ref={ref}
				id="upload"
				className="mine"
				data-testid="wrapper"
				value={10}
			/>,
		);
		const bar = screen.getByRole('progressbar');
		expect(ref.current).toBe(screen.getByTestId('wrapper'));
		expect(ref.current).toHaveClass('progress-bar-wrapper', 'mine');
		expect(ref.current).toContainElement(bar);
		expect(bar).toHaveAttribute('id', 'upload');
		expect(bar).toHaveClass('progress-bar-root', 'retro-ui');
	});

	it('passes aria-valuetext and aria-labelledby to the bar', () => {
		render(
			<>
				<span id="label">Copying files</span>
				<ProgressBar
					value={3}
					aria-labelledby="label"
					aria-valuetext="3 of 100 files"
				/>
			</>,
		);
		expect(
			screen.getByRole('progressbar', { name: 'Copying files' }),
		).toHaveAttribute('aria-valuetext', '3 of 100 files');
	});
});
