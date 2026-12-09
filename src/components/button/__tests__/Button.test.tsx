import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Button } from '../Button';

describe('Button', () => {
	it('renders its children', () => {
		render(<Button>Click me</Button>);
		expect(
			screen.getByRole('button', { name: 'Click me' }),
		).toBeInTheDocument();
	});

	it('fires onClick when clicked', async () => {
		const onClick = vi.fn();
		render(<Button onClick={onClick}>Press</Button>);
		await userEvent.click(screen.getByRole('button', { name: 'Press' }));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('respects disabled', async () => {
		const onClick = vi.fn();
		render(
			<Button onClick={onClick} disabled>
				Off
			</Button>,
		);
		const btn = screen.getByRole('button', { name: 'Off' });
		expect(btn).toBeDisabled();
		await userEvent.click(btn);
		expect(onClick).not.toHaveBeenCalled();
	});

	it('forwards ref', () => {
		const ref = React.createRef<HTMLButtonElement>();
		render(<Button ref={ref}>Ref</Button>);
		expect(ref.current).toBeInstanceOf(HTMLButtonElement);
	});
});

describe('Button props', () => {
	it('passes className, id and other props to the native button', () => {
		render(
			<Button id="ok" className="mine" type="submit" aria-busy="true">
				OK
			</Button>,
		);
		const button = screen.getByRole('button', { name: 'OK' });
		expect(button).toHaveClass('button-root', 'mine', 'retro-ui');
		expect(button).toHaveAttribute('id', 'ok');
		expect(button).toHaveAttribute('type', 'submit');
		expect(button).toHaveAttribute('aria-busy', 'true');
	});

	it('does not leak styling props to the DOM', () => {
		render(
			<Button variant="flat" size="large" disableClickEffect>
				Flat
			</Button>,
		);
		const button = screen.getByRole('button', { name: 'Flat' });
		expect(button).not.toHaveAttribute('variant');
		expect(button).not.toHaveAttribute('size');
		expect(button).not.toHaveAttribute('disableclickeffect');
	});

	it('is activated with the keyboard', async () => {
		const onClick = vi.fn();
		render(<Button onClick={onClick}>Go</Button>);
		await userEvent.tab();
		await userEvent.keyboard('{Enter}');
		await userEvent.keyboard(' ');
		expect(onClick).toHaveBeenCalledTimes(2);
	});
});
