import type { IconType } from 'react-icons';
import { FaGitAlt, FaGithub, FaSlack } from 'react-icons/fa';
import { IoLogoAppleAppstore } from 'react-icons/io5';
import { RiNextjsFill, RiReactjsLine, RiTailwindCssFill } from 'react-icons/ri';
import { SiJavascript, SiSwift, SiTypescript, SiUnity } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';

export type Tool = { name: string; area: string; icon: IconType; color: string };

export const techStack: Tool[] = [
	{ name: 'React', area: 'Web', icon: RiReactjsLine, color: '#0b8bb5' },
	{ name: 'Next.js', area: 'Web', icon: RiNextjsFill, color: '#000000' },
	{ name: 'TypeScript', area: 'Web', icon: SiTypescript, color: '#3178c6' },
	{ name: 'JavaScript', area: 'Web', icon: SiJavascript, color: '#d9a400' },
	{ name: 'Tailwind CSS', area: 'Web', icon: RiTailwindCssFill, color: '#0695b3' },
	{ name: 'Unity', area: 'Games', icon: SiUnity, color: '#000000' },
	{ name: 'C#', area: 'Games', icon: TbBrandCSharp, color: '#7a3e9d' },
	{ name: 'Swift', area: 'iPhone', icon: SiSwift, color: '#f05138' },
	{ name: 'App Store', area: 'iPhone', icon: IoLogoAppleAppstore, color: '#0d7fe8' },
	{ name: 'Git', area: 'Teamwork', icon: FaGitAlt, color: '#f05032' },
	{ name: 'GitHub', area: 'Teamwork', icon: FaGithub, color: '#181717' },
	{ name: 'Slack', area: 'Teamwork', icon: FaSlack, color: '#611f69' }
];
