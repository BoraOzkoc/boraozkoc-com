export const site = {
	// The bare domain redirects here, so this is the canonical address.
	url: 'https://www.boraozkoc.com',
	name: 'Bora Özkoç',
	asciiName: 'Bora Ozkoc',
	jobTitle: 'Software Developer',
	title: 'Bora Özkoç | Software developer adapting to the AI era',
	description:
		'Bora Özkoç is a software developer adapting to the AI era, with games in Unity, iPhone apps in Swift and web apps in React and Next.js. See all six projects.',
	university: 'Izmir University of Economics',
	// Google Analytics measurement ID (G-...). Empty means no analytics and no cookie banner.
	analyticsId: process.env.NEXT_PUBLIC_GA_ID ?? '',
	profiles: [
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/bora-ozkoc/' },
		{ label: 'GitHub', href: 'https://github.com/BoraOzkoc' },
		{ label: 'App Store', href: 'https://apps.apple.com/developer/bora-ozkoc/id1742469862' }
	]
};
