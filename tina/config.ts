import { defineConfig } from 'tinacms';
import type { Collection, TinaField } from 'tinacms';
import { Translations } from './fields/Translations';

const branch = process.env.TINA_BRANCH || process.env.HEAD || process.env.VERCEL_GIT_COMMIT_REF || 'master';

/**
 * Tina has no built-in i18n. Every content type is one collection, with the
 * language as a folder (blog) or as the filename (homepage, instellingen), so
 * the sidebar stays short and editors pick a language inside the collection.
 * Adding a language means adding files under content/<type>/ and a code to
 * `locales` in src/i18n/ui.ts — this schema needs no change.
 */
const settingsFields: TinaField[] = [
	{ type: 'image', name: 'logoUrl', label: 'Logo' },
	{
		type: 'object',
		name: 'nav',
		label: 'Navigatie',
		list: true,
		ui: { itemProps: (item) => ({ label: item?.label }) },
		fields: [
			{ type: 'string', name: 'label', label: 'Label' },
			{ type: 'string', name: 'href', label: 'Link (anchor — houd deze gelijk in alle talen)' },
		],
	},
	{ type: 'string', name: 'contactName', label: 'Naam' },
	{ type: 'string', name: 'phone', label: 'Telefoonnummer (weergave)' },
	{ type: 'string', name: 'phoneHref', label: 'Telefoonnummer (tel-link, zonder spaties)' },
	{ type: 'string', name: 'email', label: 'E-mailadres' },
	{ type: 'string', name: 'kvk', label: 'KVK-nummer' },
	{ type: 'string', name: 'priceNote', label: 'Prijsnotitie', ui: { component: 'textarea' } },
	{
		type: 'object',
		name: 'footerLinks',
		label: 'Footer-links',
		list: true,
		ui: { itemProps: (item) => ({ label: item?.label }) },
		fields: [
			{ type: 'string', name: 'label', label: 'Label' },
			{ type: 'string', name: 'href', label: 'Link' },
		],
	},
];

const homeFields: TinaField[] = [
	{
		type: 'object',
		name: 'hero',
		label: 'Opening',
		fields: [
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'subtitle', label: 'Ondertitel (optioneel)' },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
			{ type: 'string', name: 'cta', label: 'Knoptekst' },
			{ type: 'image', name: 'image', label: 'Foto' },
			{ type: 'string', name: 'imageAlt', label: 'Fotobeschrijving (voor schermlezers)' },
		],
	},
	{
		type: 'object',
		name: 'intro',
		label: 'Intro',
		fields: [
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
		],
	},
	{
		type: 'object',
		name: 'about',
		label: 'Over Mariëtte',
		fields: [
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
			{ type: 'string', name: 'blogText', label: 'Zin voor de bloglink' },
			{ type: 'string', name: 'blogLinkLabel', label: 'Bloglink: tekst' },
			{ type: 'string', name: 'blogSlug', label: 'Bloglink: bestandsnaam van het artikel, zonder .mdx' },
			{ type: 'image', name: 'image', label: 'Brede foto onder de tekst' },
			{ type: 'string', name: 'imageAlt', label: 'Fotobeschrijving (voor schermlezers)' },
			{ type: 'image', name: 'portrait', label: 'Portretfoto' },
			{ type: 'string', name: 'portraitAlt', label: 'Beschrijving portretfoto' },
		],
	},
	{
		type: 'object',
		name: 'services',
		label: 'Diensten: hoofdkeuzes',
		list: true,
		ui: { itemProps: (item) => ({ label: item?.title }) },
		fields: [
			{ type: 'string', name: 'id', label: 'ID (anchor, houd deze gelijk in alle talen)' },
			{ type: 'string', name: 'label', label: 'Korte naam (onder de foto in de fotorij)' },
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'lead', label: 'Inleidende zin (optioneel)', ui: { component: 'textarea' } },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
			{ type: 'string', name: 'note', label: 'Kleine toelichting (optioneel)', ui: { component: 'textarea' } },
			{ type: 'string', name: 'cta', label: 'Knoptekst' },
			{ type: 'image', name: 'image', label: 'Foto (in de fotorij)' },
			{ type: 'string', name: 'imageAlt', label: 'Fotobeschrijving (voor schermlezers)' },
		],
	},
	{
		type: 'object',
		name: 'moreServices',
		label: 'Diensten: overige',
		list: true,
		ui: { itemProps: (item) => ({ label: item?.title }) },
		fields: [
			{ type: 'string', name: 'id', label: 'ID (anchor, houd deze gelijk in alle talen)' },
			{ type: 'string', name: 'label', label: 'Korte naam (onder de foto in de fotorij)' },
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
			{ type: 'image', name: 'image', label: 'Foto (in de fotorij)' },
			{ type: 'string', name: 'imageAlt', label: 'Fotobeschrijving (voor schermlezers)' },
		],
	},
	{
		type: 'object',
		name: 'werkwijze',
		label: 'Zo werkt het',
		fields: [
			{ type: 'string', name: 'title', label: 'Titel' },
			{
				type: 'object',
				name: 'steps',
				label: 'Stappen',
				list: true,
				ui: { itemProps: (item) => ({ label: item?.title }) },
				fields: [
					{ type: 'string', name: 'title', label: 'Titel' },
					{ type: 'string', name: 'text', label: 'Tekst', ui: { component: 'textarea' } },
					{ type: 'string', name: 'tag', label: 'Label' },
				],
			},
		],
	},
	{
		type: 'object',
		name: 'planning',
		label: 'Meedenken over locatie',
		fields: [
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
			{ type: 'image', name: 'image', label: 'Foto' },
			{ type: 'string', name: 'imageAlt', label: 'Fotobeschrijving (voor schermlezers)' },
		],
	},
	{
		type: 'object',
		name: 'testimonials',
		label: 'Reacties (de eerste staat groot)',
		list: true,
		ui: { itemProps: (item) => ({ label: item?.author }) },
		fields: [
			{ type: 'string', name: 'quote', label: 'Reactie, letterlijk (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
			{ type: 'string', name: 'author', label: 'Van wie en wanneer' },
		],
	},
	{
		type: 'object',
		name: 'faq',
		label: 'Veelgestelde vragen',
		list: true,
		ui: { itemProps: (item) => ({ label: item?.q }) },
		fields: [
			{ type: 'string', name: 'q', label: 'Vraag' },
			{ type: 'string', name: 'a', label: 'Antwoord', ui: { component: 'textarea' } },
		],
	},
	{
		type: 'object',
		name: 'contact',
		label: 'Contact',
		fields: [
			{ type: 'string', name: 'title', label: 'Titel' },
			{ type: 'string', name: 'text', label: 'Tekst (lege regel = nieuwe alinea)', ui: { component: 'textarea' } },
		],
	},
];

const postFields: TinaField[] = [
	{ type: 'string', name: 'title', label: 'Titel', isTitle: true, required: true },
	{ type: 'datetime', name: 'date', label: 'Datum' },
	{ type: 'string', name: 'excerpt', label: 'Samenvatting', ui: { component: 'textarea' } },
	{ type: 'image', name: 'cover', label: 'Coverfoto' },
	{ type: 'rich-text', name: 'body', label: 'Inhoud', isBody: true },
];

/** Display only: renders the 'Vertalingen' panel and never receives a value. */
const translationsField: TinaField = {
	type: 'string',
	name: 'translations',
	label: 'Vertalingen',
	ui: { component: Translations },
};

/** Homepage and instellingen have exactly one document per language: content/<type>/<locale>.json. */
const perLocaleFile = {
	allowedActions: { create: false, delete: false },
	filename: { readonly: true },
} as const;

const collections: Collection[] = [
	{
		name: 'settings',
		label: 'Site-instellingen',
		path: 'content/settings',
		format: 'json',
		ui: perLocaleFile,
		fields: [translationsField, ...settingsFields],
	},
	{
		name: 'home',
		label: 'Homepage',
		path: 'content/home',
		format: 'json',
		ui: perLocaleFile,
		fields: [translationsField, ...homeFields],
	},
	{
		name: 'posts',
		label: 'Blog',
		path: 'content/posts',
		format: 'mdx',
		fields: [...postFields, translationsField],
	},
];

export default defineConfig({
	branch,
	clientId: process.env.TINA_CLIENT_ID || null,
	token: process.env.TINA_TOKEN || null,
	build: {
		outputFolder: 'admin',
		publicFolder: 'public',
	},
	media: {
		tina: {
			mediaRoot: 'uploads',
			publicFolder: 'public',
		},
	},
	schema: { collections },
});
