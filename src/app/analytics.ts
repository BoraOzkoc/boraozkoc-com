import { site } from './site';

/** Google Analytics loads only after the visitor accepts it. Without an ID nothing is shown or loaded. */
export const analyticsEnabled = site.analyticsId !== '';

export type Choice = 'granted' | 'denied';

type State = { choice: Choice | null; settingsOpen: boolean };

declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
	}
}

const STORAGE_KEY = 'analytics-consent';
const DAY_MS = 24 * 60 * 60 * 1000;
const ASK_AGAIN_AFTER_DAYS = 365;
const COOKIE_DAYS = 180;

const serverState: State = { choice: 'denied', settingsOpen: false };
const listeners = new Set<() => void>();
let state: State | null = null;

function readChoice(): Choice | null {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
		if (saved?.choice !== 'granted' && saved?.choice !== 'denied') return null;
		const age = Date.now() - Date.parse(saved.date);
		return age < ASK_AGAIN_AFTER_DAYS * DAY_MS ? saved.choice : null;
	} catch {
		return null;
	}
}

export const getServerState = () => serverState;

export function getState(): State {
	state ??= { choice: readChoice(), settingsOpen: false };
	return state;
}

export function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => void listeners.delete(listener);
}

function update(next: State) {
	state = next;
	listeners.forEach((listener) => listener());
}

export function openSettings() {
	update({ ...getState(), settingsOpen: true });
}

export function choose(choice: Choice) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, date: new Date().toISOString() }));
	} catch {
		// Storage is blocked: the choice still holds for this visit.
	}
	if (choice === 'denied') stopAnalytics();
	update({ choice, settingsOpen: false });
}

const setDisabled = (disabled: boolean) =>
	Object.assign(window, { [`ga-disable-${site.analyticsId}`]: disabled });

export function startAnalytics() {
	setDisabled(false);
	if (window.gtag) return;

	const dataLayer = (window.dataLayer ??= []);
	window.gtag = function () {
		// Google's script expects the arguments object itself, not an array.
		// eslint-disable-next-line prefer-rest-params
		dataLayer.push(arguments);
	};
	window.gtag('consent', 'default', {
		analytics_storage: 'granted',
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied'
	});
	window.gtag('js', new Date());
	window.gtag('config', site.analyticsId, {
		allow_google_signals: false,
		allow_ad_personalization_signals: false,
		cookie_expires: (COOKIE_DAYS * DAY_MS) / 1000,
		cookie_update: false
	});

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
	document.head.append(script);
}

function stopAnalytics() {
	setDisabled(true);
	const domain = location.hostname.replace(/^www\./, '');
	for (const cookie of document.cookie.split('; ')) {
		const name = cookie.split('=')[0];
		if (!name.startsWith('_ga')) continue;
		document.cookie = `${name}=; Max-Age=0; path=/`;
		document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
	}
}

export function track(event: string, params?: Record<string, string | number>) {
	if (getState().choice === 'granted') window.gtag?.('event', event, params);
}

/** `merging-dragons` becomes `open_merging_dragons`, the form Google Analytics accepts. */
export const openEvent = (id: string) => `open_${id.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
