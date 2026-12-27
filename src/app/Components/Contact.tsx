import Link from 'next/link';
import { openEvent } from '../analytics';
import { site } from '../site';
import CookieSettings from './CookieSettings';

export default function Contact() {
	return (
		<footer id="contact" data-section="contact" className="bg-contact text-contact-ink">
			<div className="shell py-20 lg:py-28">
				<h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none font-extrabold tracking-[-0.02em]">
					Write to me
				</h2>
				<p className="mt-6 text-[clamp(1.35rem,4vw,2.5rem)] leading-tight">
					<a data-track="click_email" href="mailto:boraozkoc@hotmail.com" className="text-link">
						boraozkoc@hotmail.com
					</a>
				</p>
				<div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
					<ul className="flex flex-wrap gap-x-8 gap-y-3">
						{site.profiles.map(({ label, href }) => (
							<li key={label}>
								<a
									href={href}
									data-track={openEvent(label)}
									target="_blank"
									rel="noopener noreferrer"
									className="text-link"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
					<div className="flex flex-wrap gap-x-8 gap-y-3">
						<Link href="/privacy" className="text-link">
							Privacy
						</Link>
						<Link href="/gizlilik" lang="tr" className="text-link">
							Aydınlatma metni
						</Link>
						<CookieSettings />
						<p>© {new Date().getFullYear()} Bora Özkoç</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
