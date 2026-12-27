import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content is grouped by type, with the language one level below — the layout
 * TinaCMS shows as folders inside a single collection:
 *
 *   content/settings/<locale>.json     → entry id is the locale, e.g. 'de'
 *   content/home/<locale>.json         → entry id is the locale, e.g. 'de'
 *   content/posts/<locale>/<slug>.mdx  → entry id is '<locale>/<slug>'
 *
 * Use the helpers in src/lib/content.ts to read them instead of getEntry directly.
 */
const withoutExtension = ({ entry }: { entry: string }) => entry.replace(/\.[^.]+$/, '');

const posts = defineCollection({
	loader: glob({ pattern: '**/*.mdx', base: './content/posts', generateId: withoutExtension }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		excerpt: z.string(),
		cover: z.string().optional(),
	}),
});

const navLink = z.object({ label: z.string(), href: z.string() });

const settings = defineCollection({
	loader: glob({ pattern: '*.json', base: './content/settings', generateId: withoutExtension }),
	schema: z.object({
		logoUrl: z.string(),
		nav: z.array(navLink),
		contactName: z.string(),
		phone: z.string(),
		phoneHref: z.string(),
		email: z.string(),
		kvk: z.string(),
		priceNote: z.string(),
		footerLinks: z.array(navLink),
	}),
});

const photo = { image: z.string().optional(), imageAlt: z.string().default('') };

const service = z.object({
	id: z.string(),
	/** Short name under the photo in the overview row. */
	label: z.string(),
	title: z.string(),
	lead: z.string().optional(),
	text: z.string(),
	note: z.string().optional(),
	cta: z.string(),
	...photo,
});

/** `text` and `quote` fields may hold several paragraphs, separated by a blank line. */
const home = defineCollection({
	loader: glob({ pattern: '*.json', base: './content/home', generateId: withoutExtension }),
	schema: z.object({
		hero: z.object({
			title: z.string(),
			subtitle: z.string().optional(),
			text: z.string(),
			cta: z.string(),
			...photo,
		}),
		intro: z.object({ title: z.string(), text: z.string() }),
		about: z.object({
			title: z.string(),
			text: z.string(),
			blogText: z.string().optional(),
			blogLinkLabel: z.string().optional(),
			blogSlug: z.string().optional(),
			...photo,
			portrait: z.string().optional(),
			portraitAlt: z.string().default(''),
		}),
		services: z.array(service),
		moreServices: z.array(service.pick({ id: true, label: true, title: true, text: true, image: true, imageAlt: true })),
		werkwijze: z.object({
			title: z.string(),
			steps: z.array(z.object({ title: z.string(), text: z.string(), tag: z.string().optional() })),
		}),
		planning: z.object({ title: z.string(), text: z.string(), ...photo }),
		testimonials: z.array(z.object({ quote: z.string(), author: z.string() })),
		faq: z.array(z.object({ q: z.string(), a: z.string() })),
		contact: z.object({ title: z.string(), text: z.string() }),
	}),
});

export const collections = { posts, settings, home };
