// 1. Import utilities from `astro:content`
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// 2. Import loader(s)
import { glob } from "astro/loaders";

// 3. Define your collection(s)
const blog = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/BlogPosts",
	}),
	schema: z.object({
		title: z.string(),
		date: z.string(),
		excerpt: z.string(),
		tags: z.array(z.string()).optional(),
	}),
});

const projects = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/projects",
	}),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		role: z.string().optional(),
		date: z.string(),
		tags: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		repoUrl: z.url().optional(),
		liveUrl: z.url().optional(),
		paperUrl: z.url().optional(),
	}),
});

// 4. Export a single `collections` object to register your collection(s)
export const collections = { blog, projects };
