import { projects, type Project } from './projects';
import { site } from './site';
import { techStack } from './techStack';

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;
const free = { '@type': 'Offer', price: 0, priceCurrency: 'USD' };

function projectData(project: Project) {
	const base = {
		'@id': `${site.url}/#${project.id}`,
		name: project.name,
		description: project.description,
		url: project.href,
		image: `${site.url}${project.image.src}`,
		author: { '@id': personId },
		...(project.alternateName && { alternateName: project.alternateName }),
		...(project.released && { datePublished: project.released })
	};

	switch (project.kind) {
		case 'ios-game':
			return {
				...base,
				'@type': ['VideoGame', 'MobileApplication'],
				applicationCategory: 'GameApplication',
				operatingSystem: 'iOS',
				gamePlatform: 'iOS',
				offers: free
			};
		case 'web-game':
			return {
				...base,
				'@type': ['VideoGame', 'WebApplication'],
				applicationCategory: 'GameApplication',
				operatingSystem: 'Any',
				gamePlatform: 'Web browser',
				offers: free
			};
		case 'ios-source':
			return {
				...base,
				'@type': 'SoftwareSourceCode',
				codeRepository: project.href,
				programmingLanguage: 'Swift',
				runtimePlatform: 'iOS'
			};
	}
}

export const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': personId,
			name: site.name,
			alternateName: site.asciiName,
			url: `${site.url}/`,
			image: `${site.url}/BioPhoto.jpeg`,
			jobTitle: site.jobTitle,
			description: site.description,
			alumniOf: { '@type': 'CollegeOrUniversity', name: site.university },
			knowsAbout: techStack.map((tool) => tool.name),
			sameAs: site.profiles.map((profile) => profile.href)
		},
		{
			'@type': 'WebSite',
			'@id': websiteId,
			url: `${site.url}/`,
			name: site.name,
			alternateName: site.asciiName,
			inLanguage: 'en',
			publisher: { '@id': personId }
		},
		{
			'@type': 'ProfilePage',
			'@id': `${site.url}/#page`,
			url: `${site.url}/`,
			name: site.title,
			description: site.description,
			inLanguage: 'en',
			isPartOf: { '@id': websiteId },
			mainEntity: { '@id': personId },
			hasPart: projects.map((project) => ({ '@id': `${site.url}/#${project.id}` }))
		},
		...projects.map(projectData)
	]
};
