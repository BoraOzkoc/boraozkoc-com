import type { Metadata, Viewport } from 'next';
import { Gabarito } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Analytics from './Components/Analytics';
import './globals.css';
import { site } from './site';

const gabarito = Gabarito({
	variable: '--font-gabarito',
	subsets: ['latin', 'latin-ext']
});

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: site.title,
	description: site.description,
	applicationName: site.name,
	authors: [{ name: site.name, url: site.url }],
	creator: site.name,
	alternates: {
		canonical: '/',
		types: { 'text/plain': [{ url: '/llms.txt', title: 'Plain-text summary' }] }
	},
	icons: { icon: '/favicon.ico' },
	openGraph: {
		type: 'profile',
		firstName: 'Bora',
		lastName: 'Özkoç',
		url: '/',
		siteName: site.name,
		title: site.title,
		description: site.description,
		locale: 'en_US'
	},
	twitter: { card: 'summary_large_image' },
	robots: {
		index: true,
		follow: true,
		googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 }
	}
};

export const viewport: Viewport = {
	themeColor: '#0d3b32'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={gabarito.variable}>
			<body>
				{children}
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
