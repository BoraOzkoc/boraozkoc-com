import Image from 'next/image';
import { site } from '../site';

export default function About() {
	return (
		<section id="about" className="bg-about">
			<div className="shell grid items-center gap-x-16 gap-y-10 py-20 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:py-28">
				<Image
					src="/BioPhoto.jpeg"
					alt="Bora Özkoç, arms crossed, in a black polo shirt"
					width={960}
					height={1280}
					sizes="(min-width: 768px) 40vw, 90vw"
					className="h-auto w-full max-w-md rounded-lg"
				/>
				<div>
					<h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none font-extrabold tracking-[-0.02em]">
						About me
					</h2>
					<div className="mt-6 max-w-[56ch] space-y-4 text-xl">
						<p>
							I’m a software developer and a software engineering graduate of {site.university}. I
							started out making games in C# and Unity, and I also build iPhone apps and websites.
						</p>
						<p>
							Now I’m adapting to the AI era: learning how to build software alongside AI tools,
							while I keep working with React, TypeScript and Next.js.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
