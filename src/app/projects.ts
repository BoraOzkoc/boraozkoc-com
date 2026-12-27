export type Project = {
	id: string;
	name: string;
	alternateName?: string;
	kind: 'ios-game' | 'ios-source' | 'web-game';
	/** App Store release date, YYYY-MM-DD. */
	released?: string;
	description: string;
	tools: string;
	href: string;
	linkLabel: string;
	image: { src: string; width: number; height: number; alt: string };
	cardImage: string;
};

export type ProjectGroup = {
	title: string;
	layout: 'phone' | 'browser';
	projects: Project[];
};

export const projectGroups: ProjectGroup[] = [
	{
		title: 'Mobile games',
		layout: 'phone',
		projects: [
			{
				id: 'merging-dragons',
				name: 'Merging Dragons',
				kind: 'ios-game',
				released: '2024-05-19',
				description:
					'An endless runner where you merge dragons, crack eggs and dodge obstacles on the way to the princess.',
				tools: 'Unity, C#',
				href: 'https://apps.apple.com/tr/app/merging-dragons/id6502720658?l=tr',
				linkLabel: 'Get it on the App Store',
				image: {
					src: '/projects/merging-dragons.webp',
					width: 392,
					height: 696,
					alt: 'Three dragons flying down a striped lane towards a yellow egg'
				},
				cardImage: '/projects/merging-dragons-card.webp'
			},
			{
				id: 'reconstructed-rome',
				name: 'Reconstructed Rome',
				alternateName: 'ReconstructedRome',
				kind: 'ios-game',
				released: '2024-07-01',
				description:
					'Gather stone and clay, craft sculptures and vases, and sell them to rebuild ancient Rome.',
				tools: 'Unity, C#',
				href: 'https://apps.apple.com/tr/app/reconstructedrome/id6504153435?l=tr',
				linkLabel: 'Get it on the App Store',
				image: {
					src: '/projects/reconstructed-rome.webp',
					width: 392,
					height: 696,
					alt: 'A builder working in a cloud of dust on a stone-paved Roman street'
				},
				cardImage: '/projects/reconstructed-rome-card.webp'
			}
		]
	},
	{
		title: 'iPhone apps',
		layout: 'phone',
		projects: [
			{
				id: 'map-app',
				name: 'Map App',
				kind: 'ios-source',
				description: 'Search for a place, see it on the map and read about it.',
				tools: 'Swift, SwiftUI',
				href: 'https://github.com/BoraOzkoc/SwiftUiMapApp',
				linkLabel: 'See the code on GitHub',
				image: {
					src: '/projects/map-app.webp',
					width: 393,
					height: 861,
					alt: 'A map of Rome with a card for the Colosseum'
				},
				cardImage: '/projects/map-app-card.webp'
			},
			{
				id: 'calculator',
				name: 'Calculator',
				kind: 'ios-source',
				description: 'A calculator for basic, everyday sums.',
				tools: 'Swift, SwiftUI',
				href: 'https://github.com/BoraOzkoc/Calculator',
				linkLabel: 'See the code on GitHub',
				image: {
					src: '/projects/calculator.webp',
					width: 354,
					height: 750,
					alt: 'A dark calculator with round grey and orange keys'
				},
				cardImage: '/projects/calculator-card.webp'
			}
		]
	},
	{
		title: 'Web games',
		layout: 'browser',
		projects: [
			{
				id: 'card-game',
				name: 'Card Game',
				kind: 'web-game',
				description: 'A memory game: turn the cards over and match the pairs of dogs.',
				tools: 'Next.js, TypeScript, Tailwind CSS',
				href: 'https://card-game-eosin.vercel.app',
				linkLabel: 'Play it in your browser',
				image: {
					src: '/projects/card-game.webp',
					width: 1100,
					height: 688,
					alt: 'A four by four grid of cards, each with a painted dog on the back'
				},
				cardImage: '/projects/card-game-card.webp'
			},
			{
				id: 'trivia-quiz',
				name: 'Trivia Quiz',
				kind: 'web-game',
				description: 'Random questions from random categories. See how many you know.',
				tools: 'Next.js, JavaScript, Tailwind CSS',
				href: 'https://trivia-quiz-pearl.vercel.app',
				linkLabel: 'Play it in your browser',
				image: {
					src: '/projects/trivia-quiz.webp',
					width: 1100,
					height: 688,
					alt: 'A quiz question about the 2014 World Cup with four green answer buttons'
				},
				cardImage: '/projects/trivia-quiz-card.webp'
			}
		]
	}
];

export const projects = projectGroups.flatMap((group) => group.projects);
