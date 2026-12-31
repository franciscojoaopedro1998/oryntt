import { getProducts, type Product, productSlugs } from "#/data/products";
import { serviceSlugs } from "#/data/services";
import { site, whatsappNumber } from "#/data/site";
import { teamSlugs } from "#/data/team";
import { m } from "#/paraglide/messages";
import {
	getLocale,
	type Locale,
	locales,
	localizeHref,
} from "#/paraglide/runtime";

const ogLocale: Record<Locale, string> = { pt: "pt_AO", en: "en_US" };

/** Absolute URL of a path in a given locale (pt has no prefix, en uses /en). */
export function absoluteUrl(path: string, locale: Locale = getLocale()) {
	return `${site.url}${localizeHref(path, { locale })}`;
}

/** Shared social card: the ORYNTT wordmark on night blue. */
export const ogImage = {
	url: `${site.url}/og-image.png`,
	width: "1200",
	height: "630",
};

export const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

interface PageSeo {
	path: string;
	title: string;
	description: string;
	/** Social card for this page; defaults to the logo. */
	image?: { url: string; width: string; height: string; alt: string };
	/** One or more JSON-LD nodes for this page. */
	jsonLd?: Record<string, unknown>[];
}

/**
 * Per-page head: title, description, canonical, language alternates, the
 * Open Graph / Twitter tags and the page's structured data.
 */
export function pageHead({ path, title, description, image, jsonLd }: PageSeo) {
	const locale = getLocale();
	const url = absoluteUrl(path, locale);
	const card = image ?? {
		...ogImage,
		alt: `${site.fullName}. ${site.tagline}`,
	};

	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:url", content: url },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:locale", content: ogLocale[locale] },
			...locales
				.filter((other) => other !== locale)
				.map((other) => ({
					property: "og:locale:alternate",
					content: ogLocale[other],
				})),
			{ property: "og:image", content: card.url },
			{ property: "og:image:width", content: card.width },
			{ property: "og:image:height", content: card.height },
			{ property: "og:image:alt", content: card.alt },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			{ name: "twitter:image", content: card.url },
		],
		links: [
			{ rel: "canonical", href: url },
			...locales.map((other) => ({
				rel: "alternate",
				hrefLang: other,
				href: absoluteUrl(path, other),
			})),
			{
				rel: "alternate",
				hrefLang: "x-default",
				href: absoluteUrl(path, "pt"),
			},
		],
		scripts: jsonLd
			? [
					{
						type: "application/ld+json",
						children: JSON.stringify({
							"@context": "https://schema.org",
							"@graph": jsonLd,
						}),
					},
				]
			: [],
	};
}

/** The company and the site: on every page that describes ORYNTT itself. */
export function organizationJsonLd() {
	return [
		{
			"@type": "Organization",
			"@id": organizationId,
			name: site.fullName,
			url: site.url,
			logo: `${site.url}/icon-512.png`,
			slogan: site.tagline,
			sameAs: [site.linkedin, site.instagram, site.facebook],
			description: m.meta_description(),
			email: site.email,
			telephone: `+${whatsappNumber}`,
			foundingLocation: { "@type": "Country", name: "Angola" },
			address: { "@type": "PostalAddress", addressCountry: "AO" },
			areaServed: "AO",
			contactPoint: [
				{
					"@type": "ContactPoint",
					contactType: "sales",
					email: site.email,
					telephone: `+${whatsappNumber}`,
					availableLanguage: ["Portuguese", "English"],
				},
				{
					"@type": "ContactPoint",
					contactType: "customer support",
					email: site.supportEmail,
					availableLanguage: ["Portuguese", "English"],
				},
			],
		},
		{
			"@type": "WebSite",
			"@id": websiteId,
			name: site.fullName,
			url: site.url,
			inLanguage: locales,
			publisher: { "@id": organizationId },
		},
	];
}

/** BreadcrumbList from a trail of [name, path]. */
export function breadcrumbJsonLd(trail: [string, string][]) {
	return {
		"@type": "BreadcrumbList",
		itemListElement: trail.map(([name, path], index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			item: absoluteUrl(path),
		})),
	};
}

export function productPath(slug: string) {
	return `/produtos/${slug}`;
}

/** One product as a SoftwareApplication. */
export function productJsonLd(product: Product) {
	const url = absoluteUrl(productPath(product.slug));
	return {
		"@type": "SoftwareApplication",
		"@id": `${url}#app`,
		name: product.name,
		description: product.description,
		applicationCategory: product.category,
		operatingSystem: product.platforms.join(", "),
		url,
		...(product.href || product.apps?.length
			? {
					sameAs: [
						product.href,
						...(product.apps ?? []).map((app) => app.href),
					].filter(Boolean),
				}
			: {}),
		...(product.web
			? {
					image: `${site.url}${product.web}`,
					screenshot: `${site.url}${product.web}`,
				}
			: {}),
		publisher: { "@id": organizationId },
	};
}

/** All products as an ItemList pointing at their pages. */
export function productListJsonLd(locale: Locale = getLocale()) {
	return {
		"@type": "ItemList",
		name: m.nav_products(),
		itemListElement: getProducts(locale).map((product, index) => ({
			"@type": "ListItem",
			position: index + 1,
			url: absoluteUrl(productPath(product.slug)),
			name: product.name,
		})),
	};
}

/** Paths listed in the sitemap, each served in every locale. */
export const sitemapPaths = [
	"/",
	"/produtos",
	...productSlugs.map(productPath),
	"/servicos",
	...serviceSlugs.map((slug) => `/servicos/${slug}`),
	"/tecnologias",
	"/sobre",
	...teamSlugs.map((slug) => `/equipa/${slug}`),
	"/porque-oryntt",
	"/contacto",
	"/privacidade",
];
