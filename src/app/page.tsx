import About from './Components/About';
import Contact from './Components/Contact';
import Hero from './Components/Hero';
import ProjectList from './Components/ProjectList';
import TechStack from './Components/TechStack';
import { structuredData } from './structuredData';

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
				}}
			/>
			<Hero />
			<main>
				<ProjectList />
				<TechStack />
				<About />
			</main>
			<Contact />
		</>
	);
}
