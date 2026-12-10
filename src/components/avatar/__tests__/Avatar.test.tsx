import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Avatar } from '../Avatar';

describe('Avatar', () => {
	it('is exposed as an image named by its content', () => {
		render(<Avatar>AB</Avatar>);
		expect(screen.getByRole('img', { name: 'AB' })).toBeInTheDocument();
	});

	it('has no image role when it has no name', () => {
		render(<Avatar src="/a.png" />);
		expect(screen.queryByRole('img')).toBeNull();
	});
});

describe('Avatar naming and image', () => {
	it('lets aria-label name an image avatar', () => {
		render(<Avatar src="/a.png" aria-label="Ada Lovelace" />);
		expect(
			screen.getByRole('img', { name: 'Ada Lovelace' }),
		).toBeInTheDocument();
	});

	it('prefers a consumer aria-label over the initials', () => {
		render(<Avatar aria-label="Ada Lovelace">AL</Avatar>);
		expect(
			screen.getByRole('img', { name: 'Ada Lovelace' }),
		).toBeInTheDocument();
	});

	it('falls back to the colour fill when the image fails, and retries a new src', () => {
		const { container, rerender } = render(
			<Avatar src="/broken.png">AB</Avatar>,
		);
		// eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
		const probe = () => container.querySelector('img');
		expect(probe()).toHaveAttribute('src', '/broken.png');
		fireEvent.error(probe() as HTMLImageElement);
		expect(probe()).toBeNull();
		rerender(<Avatar src="/other.png">AB</Avatar>);
		expect(probe()).toHaveAttribute('src', '/other.png');
	});

	it('uses text that reads on the fill', () => {
		render(
			<>
				<Avatar color="greyscale">AB</Avatar>
				<Avatar color="greyscale-dark">CD</Avatar>
			</>,
		);
		// The grey fill is the button face, so its text is the button text of
		// the colour scheme: black unless a scheme says otherwise.
		expect(screen.getByRole('img', { name: 'AB' })).toHaveStyle(
			'color: var(--retro-button-text, #000000)',
		);
		// White on the 50% grey is 3.9:1, below 4.5:1. Black is 5.3:1.
		expect(screen.getByRole('img', { name: 'CD' })).toHaveStyle(
			'color: rgb(0, 0, 0)',
		);
	});

	it('forwards its ref and merges class names', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Avatar ref={ref} className="mine">
				AB
			</Avatar>,
		);
		expect(ref.current).toHaveClass('avatar-root', 'retro-ui', 'mine');
	});
});
