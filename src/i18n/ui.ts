/**
 * Central language table. Adding a language means: add it here, add the same
 * code to `locales` in tina/config.ts, and create content/<code>/.
 */
export const locales = ['nl', 'de'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'nl';

/** Label in the header switcher. */
export const localeLabel: Record<Locale, string> = { nl: 'NL', de: 'DE' };
/** BCP 47 tag for <html lang>, hreflang and date formatting. */
export const localeTag: Record<Locale, string> = { nl: 'nl-NL', de: 'de-DE' };

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);
export const toLocale = (value: unknown): Locale => (isLocale(value) ? value : defaultLocale);

/**
 * Route param for `[...locale]`. The default language lives at the root, so it
 * has no prefix and therefore no param.
 */
export const localeParam = (locale: Locale) => (locale === defaultLocale ? undefined : locale);

/** Absolute path for `path` in `locale` — localePath('de', '/blog/') → '/de/blog/'. */
export const localePath = (locale: Locale, path = '/') => (locale === defaultLocale ? path : `/${locale}${path}`);

/** Strips the locale prefix off a pathname — '/de/blog/' → '/blog/'. */
export const stripLocale = (pathname: string) => {
	const match = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
	return match ? pathname.slice(match.length + 1) || '/' : pathname;
};

const ui = {
	nl: {
		'site.title': 'Jet married: trouwambtenaar op Texel',
		'site.description':
			'Een onvergetelijke huwelijksceremonie op Texel of een andere unieke locatie, met een persoonlijke speech van Mariëtte Boot.',
		'header.nav': 'Hoofdmenu',
		'header.menu': 'Menu',
		'header.close': 'Sluit',
		'header.language': 'Taal',
		'services.title': 'Ceremonies',
		'services.more': 'Lees meer',
		'services.less': 'Lees minder',
		'testimonials.title': 'Wat bruidsparen zeggen',
		'faq.title': 'Veelgestelde vragen',
		'faq.intro': 'Staat jullie vraag er niet bij? Bel gerust:',
		'contact.name': 'Naam',
		'contact.email': 'E-mail',
		'contact.message': 'Bericht',
		'contact.consent': 'Ik ga akkoord met de privacyverklaring',
		'contact.submit': 'Versturen',
		'blog.teaserTitle': 'Uit mijn blog',
		'blog.all': 'Alle verhalen',
		'blog.indexTitle': 'Verhalen van Jet married',
		'blog.pageTitle': 'Blog van Jet married',
		'blog.back': 'Alle verhalen',
	},
	de: {
		'site.title': 'Jet married: Traurednerin auf Texel',
		'site.description':
			'Eine unvergessliche freie Trauung auf Texel, mit einer ganz persönlichen Traurede von Mariëtte Boot.',
		'header.nav': 'Hauptmenü',
		'header.menu': 'Menü',
		'header.close': 'Schließen',
		'header.language': 'Sprache',
		'services.title': 'Zeremonien',
		'services.more': 'Mehr lesen',
		'services.less': 'Weniger lesen',
		'testimonials.title': 'Was Brautpaare sagen',
		'faq.title': 'Häufig gestellte Fragen',
		'faq.intro': 'Ist eure Frage nicht dabei? Ruft einfach an:',
		'contact.name': 'Name',
		'contact.email': 'E-Mail',
		'contact.message': 'Nachricht',
		'contact.consent': 'Ich stimme der Datenschutzerklärung zu',
		'contact.submit': 'Absenden',
		'blog.teaserTitle': 'Aus meinem Blog',
		'blog.all': 'Alle Geschichten',
		'blog.indexTitle': 'Geschichten von Jet married',
		'blog.pageTitle': 'Blog von Jet married',
		'blog.back': 'Alle Geschichten',
	},
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLocale];

/**
 * Usage in a component: `const t = useTranslations(Astro.currentLocale);`
 * Falls back to the default language when a key has not been translated yet.
 */
export const useTranslations = (locale?: string | null) => {
	const current = toLocale(locale);
	return (key: UIKey): string => ui[current][key] ?? ui[defaultLocale][key];
};

/** Formats a date in the given language, e.g. '10 april 2023' / '10. April 2023'. */
export const formatDate = (date: Date, locale: Locale) =>
	date.toLocaleDateString(localeTag[locale], { day: 'numeric', month: 'long', year: 'numeric' });
