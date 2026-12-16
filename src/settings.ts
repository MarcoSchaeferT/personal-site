interface Profile {
	fullName: string
	title: string
	institute: string
	bio: string
	cv_pdf: string
	author_name: string
	research_areas: { title: string; description: string; field: string }[]
}

export const profile: Profile = {
	fullName: 'Marco Schäfer',
	title: '',
	institute: '',
	bio: '',
	cv_pdf: '', // Optional path inside public/, e.g. '/cv.pdf'
	author_name: '', // Author name to be highlighted in the papers section
	research_areas: [
		{
			title: 'Applied Software Engineering',
			description: 'Dummy research area placeholder.',
			field: 'computer-science',
		},
	],
}

// Set equal to an empty string to hide the icon that you don't want to display
export const social = {
	email: '',
	linkedin: '',
	x: '',
	bluesky: '',
	github: '',
	gitlab: '',
	scholar: '',
	inspire: '',
	arxiv: '',
	orcid: '',
}

export const template = {
	website_url: 'https://marcoschaefert.github.io', // Astro needs to know your site’s deployed URL to generate a sitemap. It must start with http:// or https://
	menu_left: false,
	transitions: true,
	lightTheme: 'emerald', // Select one of the Daisy UI Themes or create your own
	darkTheme: 'dim', // Select one of the Daisy UI Themes or create your own
	excerptLength: 200,
	postPerPage: 5,
	base: '/personal-site', // Repository name starting with /
}

export const seo = {
	default_title: 'Marco Schäfer',
	default_description: 'Personal portfolio, CV, projects, and publications of Marco Schäfer.',
}
