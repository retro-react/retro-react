import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { StatusBar, StatusBarField } from '../StatusBar';

describe('StatusBar', () => {
	it('is a labelled region, not a live region', () => {
		render(
			<StatusBar>
				<StatusBarField grow>3 object(s)</StatusBarField>
			</StatusBar>,
		);
		expect(screen.getByRole('region', { name: 'Status bar' })).toHaveClass(
			'statusbar-root',
			'retro-ui',
		);
		expect(screen.queryByRole('status')).not.toBeInTheDocument();
	});

	it('takes its name from the consumer', () => {
		render(
			<>
				<span id="title">Explorer status</span>
				<StatusBar aria-labelledby="title" />
				<StatusBar aria-label="Download progress" />
			</>,
		);
		const named = screen.getByRole('region', { name: 'Explorer status' });
		expect(named).not.toHaveAttribute('aria-label');
		expect(
			screen.getByRole('region', { name: 'Download progress' }),
		).toBeInTheDocument();
	});

	it('forwards refs, class names and other props', () => {
		const barRef = createRef<HTMLDivElement>();
		const fieldRef = createRef<HTMLDivElement>();
		render(
			<StatusBar ref={barRef} className="custom">
				<StatusBarField ref={fieldRef} role="status" className="field">
					Ready
				</StatusBarField>
			</StatusBar>,
		);
		expect(barRef.current).toHaveClass('custom');
		expect(fieldRef.current).toBe(screen.getByRole('status'));
		expect(fieldRef.current).toHaveClass('statusbarfield-root', 'field');
	});
});
