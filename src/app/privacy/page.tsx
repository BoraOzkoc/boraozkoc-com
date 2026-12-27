import type { Metadata } from 'next';
import { analyticsEnabled } from '../analytics';
import LegalPage from '../Components/LegalPage';

export const metadata: Metadata = {
	title: 'Privacy notice | Bora Özkoç',
	description: 'What data boraozkoc.com collects, why, and how to change your choice.',
	alternates: { canonical: '/privacy', languages: { en: '/privacy', tr: '/gizlilik' } }
};

export default function Privacy() {
	return (
		<LegalPage
			lang="en"
			title="Privacy notice"
			updated="Last updated 27 December 2026"
			home="Back to the site"
			other={{ href: '/gizlilik', label: 'Türkçe', lang: 'tr' }}
		>
			<p>
				This is the personal website of Bora Özkoç, who is responsible for the data described here
				(the data controller). My email address is at the bottom of this page.
			</p>

			{analyticsEnabled && (
				<>
					<h2>Visit statistics, only if you accept</h2>
					<p>
						If you accept, Google Analytics loads and sets cookies whose names start with _ga. It
						records the pages you open, the links and buttons you click, your approximate location,
						your browser and device type, and the site you came from. Your browser also sends Google
						your IP address when it connects. I use this to see which parts of the site are useful.
						I see totals and visits, never your name, and advertising features are turned off.
					</p>
					<p>
						The legal basis is your consent (GDPR Article 6(1)(a), KVKK Article 5(1)). If you
						decline, Google Analytics is never loaded. The cookies last up to 180 days, and Google
						Analytics keeps visitor-level data for two months.
					</p>
				</>
			)}

			<h2>What is needed to run the site</h2>
			<p>
				The site is hosted by Vercel. To deliver a page and keep the service secure, Vercel
				processes technical data such as your IP address and browser type. Vercel Speed Insights
				measures how fast pages load. According to Vercel, those measurements are anonymous and not
				tied to a visitor or an IP address. The legal basis is my legitimate interest in a working,
				secure site (GDPR Article 6(1)(f), KVKK Article 5(2)(f)).
			</p>
			{analyticsEnabled && (
				<p>
					Your browser also remembers your answer to the cookie question for a year, so I don’t have
					to ask on every visit.
				</p>
			)}

			<h2>If you write to me</h2>
			<p>
				I use your email address and message only to reply, and keep them for as long as the
				conversation needs.
			</p>

			<h2>Who receives the data</h2>
			<p>
				{analyticsEnabled
					? 'Google and Vercel process the data described above for me. Both can process it outside your country, including in the United States.'
					: 'Vercel processes the technical data described above for me. It can process it outside your country, including in the United States.'}{' '}
				I don’t sell data or share it with advertisers.
			</p>

			<h2>Your rights</h2>
			<p>
				You can ask me what data I hold about you, and ask me to correct it, delete it, restrict its
				use or send you a copy.{' '}
				{analyticsEnabled
					? 'You can object to its use, and withdraw your consent at any time with “Cookie settings” at the bottom of the page.'
					: 'You can also object to its use.'}{' '}
				You can also complain to your data protection authority. In Türkiye that is the Personal
				Data Protection Authority (KVKK).
			</p>
		</LegalPage>
	);
}
