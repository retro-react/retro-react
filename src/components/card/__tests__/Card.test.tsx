import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Card } from '../Card';

describe('Card', () => {
	it('renders header, children and footer', () => {
		render(
			<Card header="Title" footer="Foot">
				<p>Body</p>
			</Card>,
		);
		expect(screen.getByText('Title')).toBeInTheDocument();
		expect(screen.getByText('Body')).toBeInTheDocument();
		expect(screen.getByText('Foot')).toBeInTheDocument();
	});

	it('renders image when provided', () => {
		render(
			<Card image="https://example.test/img.png" alt="example">
				body
			</Card>,
		);
		expect(screen.getByAltText('example')).toBeInTheDocument();
	});
});

describe('Card labelling and image fallback', () => {
	it('is a group labelled by its header when it has an id', () => {
		render(
			<Card id="profile" header="Profile">
				Body
			</Card>,
		);
		const card = screen.getByRole('group', { name: 'Profile' });
		expect(card).toHaveAttribute('aria-describedby', 'profile-content');
		expect(screen.getByText('Body')).toHaveAttribute('id', 'profile-content');
	});

	it('has no dangling id references without an id', () => {
		render(<Card header="Profile">Body</Card>);
		const card = screen.getByRole('group');
		expect(card).not.toHaveAttribute('aria-labelledby');
		expect(card).not.toHaveAttribute('aria-describedby');
	});

	it('drops an image that fails to load and tries a new one', () => {
		const { rerender } = render(
			<Card image="/broken.png" alt="Photo">
				Body
			</Card>,
		);
		fireEvent.error(screen.getByAltText('Photo'));
		expect(screen.queryByAltText('Photo')).not.toBeInTheDocument();
		rerender(
			<Card image="/other.png" alt="Photo">
				Body
			</Card>,
		);
		expect(screen.getByAltText('Photo')).toHaveAttribute('src', '/other.png');
	});

	it('forwards its ref and merges class names', () => {
		const ref = createRef<HTMLDivElement>();
		render(
			<Card ref={ref} className="mine">
				Body
			</Card>,
		);
		expect(ref.current).toHaveClass('card-root', 'retro-ui', 'mine');
	});
});
