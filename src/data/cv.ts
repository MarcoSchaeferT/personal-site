import type { Education, Experience, Publication, Skill } from '@/types/cv';

export const experiences: Experience[] = [
	{
		company: 'Example Org',
		time: '2024 - Present',
		title: 'Software Engineer',
		location: 'Remote',
		description: 'Dummy experience entry.',
	},
];

export const education: Education[] = [
	{
		school: 'Example University',
		time: '2020 - 2024',
		degree: 'B.Sc. Computer Science',
		location: 'Berlin',
		description: 'Dummy education entry.',
	},
];

export const skills: Skill[] = [
	{
		title: 'Core Stack',
		description: 'TypeScript, Astro, Node.js',
	},
];

export const publications: Publication[] = [
	{
		title: 'Example Paper Title',
		authors: 'Marco Schäfer',
		journal: 'Example Journal',
		time: '2025',
		abstract: 'Dummy publication summary.',
	},
];
