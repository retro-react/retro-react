import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Group } from '../Group';

describe('Group', () => {
	it('lays its children out in a row with the default gap', () => {
		render(
			<Group data-testid="group">
				<span>a</span>
				<span>b</span>
			</Group>,
		);
		expect(screen.getByTestId('group')).toHaveStyle({
			display: 'flex',
			flexDirection: 'row',
			gap: '10px',
		});
	});

	it('applies direction and gap', () => {
		render(
			<Group data-testid="group" direction="column" gap="4px">
				<span>a</span>
			</Group>,
		);
		expect(screen.getByTestId('group')).toHaveStyle({
			flexDirection: 'column',
			gap: '4px',
		});
	});

	it('lets a consumer style win and keeps the layout styles', () => {
		render(
			<Group data-testid="group" style={{ gap: '2px', color: 'red' }}>
				<span>a</span>
			</Group>,
		);
		expect(screen.getByTestId('group')).toHaveStyle({
			display: 'flex',
			gap: '2px',
			color: 'rgb(255, 0, 0)',
		});
	});

	it('forwards its ref and merges class names', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Group ref={ref} className="mine" id="actions">
				<span>a</span>
			</Group>,
		);
		expect(ref.current).toHaveClass('group-root', 'retro-ui', 'mine');
		expect(ref.current).toHaveAttribute('id', 'actions');
	});
});
