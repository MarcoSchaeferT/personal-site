import { profile, template } from '../settings';

export function highlightAuthor(authors: string): string {
	const authorName = profile.author_name.trim();
	if (!authorName) {
		return authors;
	}
	const authorList = authors.split(', ');
	if (authorList.includes(authorName)) {
		return authors.replace(
			authorName,
			`<span class='font-medium underline'>${authorName}</span>`,
		);
	}
	return authors;
}

export function trimExcerpt(excerpt: string): string {
	const excerptLength = template.excerptLength;
	return excerpt.length > excerptLength
		? `${excerpt.substring(0, excerptLength)}...`
		: excerpt;
}

export function getTagUrl(tag: string): string {
	return `${template.base}/blog/tags/${encodeURIComponent(tag)}`;
}
