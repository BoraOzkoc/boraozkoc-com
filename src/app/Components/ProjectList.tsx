import Image from 'next/image';
import { openEvent } from '../analytics';
import { projectGroups, type Project, type ProjectGroup } from '../projects';

function ProjectItem({ project, layout }: { project: Project; layout: ProjectGroup['layout'] }) {
	const isPhone = layout === 'phone';
	return (
		<li id={project.id} className={isPhone ? 'flex items-end gap-5' : 'flex flex-col gap-5'}>
			<Image
				{...project.image}
				alt={project.image.alt}
				sizes={isPhone ? '180px' : '(min-width: 1024px) 440px, 90vw'}
				className={
					isPhone ? 'h-auto w-[42%] max-w-44 shrink-0 rounded-[1.4rem]' : 'h-auto w-full rounded-lg'
				}
			/>
			<div>
				<h4 className="text-2xl leading-tight font-bold">{project.name}</h4>
				<p className="mt-2 max-w-[36ch]">{project.description}</p>
				<p className="text-ink/75 mt-2 text-base">{project.tools}</p>
				<p className="mt-4">
					<a
						href={project.href}
						data-track={openEvent(project.id)}
						target="_blank"
						rel="noopener noreferrer"
						className="text-link"
					>
						{project.linkLabel}
					</a>
				</p>
			</div>
		</li>
	);
}

export default function ProjectList() {
	return (
		<section id="projects" data-section="project_list" className="shell py-20 lg:py-28">
			<h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none font-extrabold tracking-[-0.02em]">
				All six projects
			</h2>
			{projectGroups.map((group) => (
				<div
					key={group.title}
					className="mt-14 grid gap-x-10 gap-y-8 lg:mt-20 lg:grid-cols-[13rem_minmax(0,1fr)]"
				>
					<h3 className="text-2xl leading-tight font-medium">{group.title}</h3>
					<ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
						{group.projects.map((project) => (
							<ProjectItem key={project.id} project={project} layout={group.layout} />
						))}
					</ul>
				</div>
			))}
		</section>
	);
}
