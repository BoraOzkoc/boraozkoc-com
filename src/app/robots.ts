import type { MetadataRoute } from 'next';
import { site } from './site';

// Every crawler is welcome, search engines and AI assistants alike.
export default function robots(): MetadataRoute.Robots {
	return {
		rules: { userAgent: '*', allow: '/' },
		sitemap: `${site.url}/sitemap.xml`
	};
}
