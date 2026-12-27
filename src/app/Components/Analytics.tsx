'use client';

import Link from 'next/link';
import { useEffect, useSyncExternalStore } from 'react';
import {
	analyticsEnabled,
	choose,
	getServerState,
	getState,
	startAnalytics,
	subscribe,
	track
} from '../analytics';

const texts = {
	en: {
		title: 'May I count visits?',
		body: 'With your permission, Google Analytics sets cookies to show me which pages and links get used. The site works the same if you decline.',
		accept: 'Accept',
		decline: 'Decline',
		more: 'Privacy notice',
		href: '/privacy'
	},
	tr: {
		title: 'Ziyaretinizi ölçebilir miyim?',
		body: 'İzin verirseniz Google Analytics, hangi sayfa ve bağlantıların kullanıldığını göstermek için çerez kullanır. Reddederseniz site aynı şekilde çalışır.',
		accept: 'Kabul et',
		decline: 'Reddet',
		more: 'Aydınlatma metni',
		href: '/gizlilik'
	}
};

function useConsent() {
	return useSyncExternalStore(subscribe, getState, getServerState);
}

function ConsentBanner() {
	const lang = navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
	const text = texts[lang];
	const button =
		'bg-ink cursor-pointer rounded-full px-6 py-2.5 font-semibold text-white hover:underline';
	return (
		<section
			lang={lang}
			aria-labelledby="consent-title"
			className="text-ink ring-ink fixed inset-x-4 bottom-4 z-50 rounded-2xl bg-white p-5 text-base ring-2 sm:right-auto sm:max-w-md"
		>
			<h2 id="consent-title" className="text-xl font-bold">
				{text.title}
			</h2>
			<p className="mt-1.5">
				{text.body}{' '}
				<Link href={text.href} className="text-link">
					{text.more}
				</Link>
			</p>
			<div className="mt-4 flex gap-3">
				<button type="button" className={button} onClick={() => choose('denied')}>
					{text.decline}
				</button>
				<button type="button" className={button} onClick={() => choose('granted')}>
					{text.accept}
				</button>
			</div>
		</section>
	);
}

export default function Analytics() {
	const { choice, settingsOpen } = useConsent();

	useEffect(() => {
		if (analyticsEnabled && choice === 'granted') startAnalytics();
	}, [choice]);

	// One listener for the page: any element with data-track is counted under that name.
	useEffect(() => {
		if (!analyticsEnabled) return;
		const onClick = (event: MouseEvent) => {
			const el = (event.target as Element).closest<HTMLElement>('[data-track]');
			if (!el) return;
			track(el.dataset.track!, {
				section: el.closest<HTMLElement>('[data-section]')?.dataset.section ?? 'other'
			});
		};
		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, []);

	return analyticsEnabled && (choice === null || settingsOpen) ? <ConsentBanner /> : null;
}
