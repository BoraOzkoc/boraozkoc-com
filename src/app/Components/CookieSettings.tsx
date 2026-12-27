'use client';

import { analyticsEnabled, openSettings } from '../analytics';

export default function CookieSettings() {
	if (!analyticsEnabled) return null;
	return (
		<button type="button" onClick={openSettings} className="text-link cursor-pointer">
			Cookie settings
		</button>
	);
}
