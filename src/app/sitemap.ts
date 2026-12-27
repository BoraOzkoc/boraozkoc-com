import type { MetadataRoute } from 'next';
import { projects } from './projects';
import { site } from './site';

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: `${site.url}/`,
			images: [
				`${site.url}/BioPhoto.jpeg`,
				...projects.map((project) => `${site.url}${project.image.src}`)
			]
		},
		{ url: `${site.url}/privacy` },
		{ url: `${site.url}/gizlilik` }
	];
}
