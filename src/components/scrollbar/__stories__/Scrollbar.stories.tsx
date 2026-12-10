import type { Meta, StoryObj } from '@storybook/react-vite';
import { Scrollbar, ScrollbarVariant } from '../index';

const meta: Meta<typeof Scrollbar> = {
	title: 'App chrome/Scrollbar',
	id: 'components-scrollbar',
	component: Scrollbar,
	parameters: {
		docs: {
			description: {
				component:
					'Applies a retro custom scrollbar style to its content. Works in WebKit-based browsers via `::-webkit-scrollbar`.',
			},
		},
	},
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['default', 'windows', 'terminal', 'amber'],
			description:
				'Scrollbar style: `default` (Win95/98), `windows` (darker thumb), `terminal`, `amber`.',
		},
	},
};

export default meta;
type Story = StoryObj<typeof Scrollbar>;

const sampleContent = `It was a time when grunge ruled the airwaves, and everybody was dialing up to the world wide web. Jordan soared on the basketball court, while Ross and Rachel kept us glued to our TV sets.

Life was simpler back then. We rocked out to Nirvana and Pearl Jam on our Walkmans, and we hopped on our skateboards to cruise the streets. Our cell phones were as big as bricks, but we didn't care; we were too busy playing Snake or trading Pokémon cards.

The 90s brought us the Spice Girls and boy bands, and we all wanted to be like our favorite TV characters from Saved by the Bell or Beverly Hills, 90210. We marveled at the special effects in Jurassic Park.

Those were the days of AOL Instant Messenger, of Saturday morning cartoons, and of rollerblading in the park.`;

const ScrollBox = ({ variant }: { variant: ScrollbarVariant }) => (
	<Scrollbar variant={variant}>
		{/* A scrolling area needs a tab stop and a name for keyboard users. */}
		<div
			// eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard scrolling
			tabIndex={0}
			role="region"
			aria-label={`Sample text, ${variant} scrollbar`}
			style={{
				width: 260,
				height: 220,
				overflowY: 'scroll',
				background: 'white',
				padding: 4,
				border: '1px solid',
				borderColor: '#808080 #fff #fff #808080',
				boxShadow: 'inset 1px 1px 0 #000, inset -1px -1px 0 #dfdfdf',
				fontFamily: "'MS Sans Serif', Tahoma, sans-serif",
				fontSize: 11,
				lineHeight: 1.4,
				whiteSpace: 'pre-line',
			}}
		>
			{sampleContent}
		</div>
	</Scrollbar>
);

export const Default: Story = {
	args: { variant: 'default' },
	render: (args) => <ScrollBox variant={args.variant ?? 'default'} />,
};

export const Variants: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
			{(['default', 'windows', 'terminal', 'amber'] as const).map((v) => (
				<div key={v}>
					<div
						style={{
							fontFamily: "'MS Sans Serif', Tahoma, sans-serif",
							fontSize: 11,
							marginBottom: 6,
						}}
					>
						{v}
					</div>
					<ScrollBox variant={v} />
				</div>
			))}
		</div>
	),
};
