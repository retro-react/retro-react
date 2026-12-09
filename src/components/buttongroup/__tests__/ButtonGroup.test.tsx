import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Button } from '../../button/Button';
import { ButtonGroup } from '../ButtonGroup';

describe('ButtonGroup', () => {
	it('arrow keys skip children that are not Buttons', async () => {
		render(
			<ButtonGroup>
				<Button>One</Button>
				<span>separator</span>
				<Button>Two</Button>
			</ButtonGroup>,
		);
		const one = screen.getByRole('button', { name: 'One' });
		const two = screen.getByRole('button', { name: 'Two' });

		one.focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(two).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		expect(one).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(two).toHaveFocus();
	});

	it('keeps arrow navigation when the consumer passes onKeyDown', async () => {
		const onKeyDown = vi.fn();
		render(
			<ButtonGroup onKeyDown={onKeyDown}>
				<Button>One</Button>
				<Button>Two</Button>
			</ButtonGroup>,
		);
		screen.getByRole('button', { name: 'One' }).focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(onKeyDown).toHaveBeenCalledTimes(1);
		expect(screen.getByRole('button', { name: 'Two' })).toHaveFocus();
	});
});

describe('ButtonGroup focus and refs', () => {
	it('wraps around and skips disabled buttons', async () => {
		render(
			<ButtonGroup>
				<Button>One</Button>
				<Button disabled>Two</Button>
				<Button>Three</Button>
			</ButtonGroup>,
		);
		screen.getByRole('button', { name: 'One' }).focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(screen.getByRole('button', { name: 'Three' })).toHaveFocus();
		await userEvent.keyboard('{ArrowRight}');
		expect(screen.getByRole('button', { name: 'One' })).toHaveFocus();
		await userEvent.keyboard('{ArrowLeft}');
		expect(screen.getByRole('button', { name: 'Three' })).toHaveFocus();
	});

	it('skips its own handling when the consumer prevents the key', async () => {
		render(
			<ButtonGroup onKeyDown={(event) => event.preventDefault()}>
				<Button>One</Button>
				<Button>Two</Button>
			</ButtonGroup>,
		);
		screen.getByRole('button', { name: 'One' }).focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(screen.getByRole('button', { name: 'One' })).toHaveFocus();
	});

	it("keeps a child Button's own ref", () => {
		const childRef = createRef<HTMLButtonElement>();
		const groupRef = createRef<HTMLDivElement>();
		render(
			<ButtonGroup ref={groupRef} className="mine" aria-label="Actions">
				<Button ref={childRef}>One</Button>
			</ButtonGroup>,
		);
		expect(childRef.current).toBe(screen.getByRole('button', { name: 'One' }));
		expect(groupRef.current).toBe(
			screen.getByRole('group', { name: 'Actions' }),
		);
		expect(groupRef.current).toHaveClass('button-group-root', 'mine');
	});
});
