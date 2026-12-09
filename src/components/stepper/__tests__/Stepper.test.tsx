import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Stepper } from '../Stepper';

describe('Stepper', () => {
	it('renders the steps as a list and marks the current one', () => {
		render(<Stepper activeStep={1} steps={['Cart', 'Pay', 'Done']} />);
		expect(screen.getByRole('list')).toBeInTheDocument();
		const items = screen.getAllByRole('listitem');
		expect(items).toHaveLength(3);
		expect(items[0]).not.toHaveAttribute('aria-current');
		expect(items[1]).toHaveAttribute('aria-current', 'step');
		expect(items[2]).not.toHaveAttribute('aria-current');
	});

	it('names the steps when labels are hidden', () => {
		render(
			<Stepper activeStep={0} steps={['Cart', 'Pay']} showLabels={false} />,
		);
		expect(screen.getAllByRole('listitem')[1]).toHaveAttribute(
			'aria-label',
			'Pay',
		);
	});
});

describe('Stepper states', () => {
	it('numbers the current and coming steps and leaves completed ones blank', () => {
		render(<Stepper activeStep={1} steps={['Cart', 'Pay', 'Done']} />);
		const items = screen.getAllByRole('listitem');
		expect(items[0]).toHaveTextContent(/^Cart$/);
		expect(items[1]).toHaveTextContent(/^2Pay$/);
		expect(items[2]).toHaveTextContent(/^3Done$/);
	});

	it('draws one connector between each pair of steps, outside the list items', () => {
		render(<Stepper activeStep={0} steps={['Cart', 'Pay', 'Done']} />);
		const list = screen.getByRole('list');
		// eslint-disable-next-line testing-library/no-node-access
		expect(list.childElementCount).toBe(5);
		expect(screen.getAllByRole('presentation')).toHaveLength(2);
	});

	it('renders nothing inside the list for no steps', () => {
		render(<Stepper activeStep={0} steps={[]} />);
		expect(screen.getByRole('list')).toBeEmptyDOMElement();
	});

	it('forwards its ref, class names and other props to the root', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Stepper
				ref={ref}
				activeStep={0}
				steps={['Cart']}
				className="custom"
				aria-label="Checkout"
			/>,
		);
		const list = screen.getByRole('list', { name: 'Checkout' });
		expect(ref.current).toBe(list);
		expect(list).toHaveClass('stepper-root', 'custom', 'retro-ui');
	});
});
