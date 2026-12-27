import { projectGroups } from '../projects';
import { site } from '../site';
import { techStack } from '../techStack';

export const dynamic = 'force-static';

function toolsByArea() {
	const areas = new Map<string, string[]>();
	for (const { area, name } of techStack) {
		areas.set(area, [...(areas.get(area) ?? []), name]);
	}
	return [...areas].map(([area, names]) => `- ${area}: ${names.join(', ')}`).join('\n');
}

const projectSections = projectGroups
	.map(
		(group) =>
			`### ${group.title}\n\n` +
			group.projects
				.map(
					(project) =>
						`- [${project.name}](${project.href}): ${project.description} Built with ${project.tools}.` +
						(project.released ? ` Released on the App Store on ${project.released}.` : '')
				)
				.join('\n')
	)
	.join('\n\n');

const body = `# ${site.name}

> ${site.description}

- Name: ${site.name} (also written ${site.asciiName})
- Job: ${site.jobTitle}
- Education: Software engineering degree, ${site.university}
- Focus: adapting to the AI era, with a background in games (Unity, C#), iPhone apps (Swift) and the web (React, TypeScript, Next.js)
- Website: ${site.url}/

## Projects

${projectSections}

## Tech stack

${toolsByArea()}

## Contact

- [Contact section](${site.url}/#contact)
${site.profiles.map(({ label, href }) => `- [${label}](${href})`).join('\n')}
`;

export function GET() {
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
