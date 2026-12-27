import Link from 'next/link';
import Contact from './Contact';

type Props = {
	lang: 'en' | 'tr';
	title: string;
	updated: string;
	home: string;
	other: { href: string; label: string; lang: 'en' | 'tr' };
	children: React.ReactNode;
};

export default function LegalPage({ lang, title, updated, home, other, children }: Props) {
	return (
		<>
			<main lang={lang} className="shell py-8 pb-20 lg:pb-28">
				<nav className="flex justify-between gap-6">
					<Link href="/" className="text-link">
						{home}
					</Link>
					<Link href={other.href} lang={other.lang} hrefLang={other.lang} className="text-link">
						{other.label}
					</Link>
				</nav>
				<h1 className="mt-14 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none font-extrabold tracking-[-0.02em]">
					{title}
				</h1>
				<p className="mt-4">{updated}</p>
				<div className="legal mt-10 max-w-[68ch]">{children}</div>
			</main>
			<Contact />
		</>
	);
}
