import {
	Facebook,
	Instagram,
	Linkedin,
	type LucideIcon,
	MessageCircle,
} from "lucide-react";

export interface SocialLink {
	label: string;
	href: string;
	icon: LucideIcon;
}

/**
 * Brand-level constants that never need translating.
 * All copy that varies by language lives in Paraglide messages
 * (`messages/{pt,en}.json`) or in the locale-aware content below.
 */
export const site = {
	name: "ORYNTT",
	/** Production origin, no trailing slash. Canonical URLs, the sitemap and
	 * social cards are built from it. */
	url: "https://www.oryntt.xyz",
	fullName: "ORYNTT",
	tagline: "Ideas into Impact.",
	/** Sales, partnerships and new projects. */
	email: "comercial@oryntt.xyz",
	/** Support for existing clients and privacy requests. */
	supportEmail: "suporte@oryntt.xyz",
	location: "Angola",
	linkedin: "https://www.linkedin.com/company/oryntt",
	instagram: "https://www.instagram.com/orynt_t",
	facebook: "https://www.facebook.com/oryntt",
} as const;

/** Phone and WhatsApp, international format, digits only. */
export const whatsappNumber = "244935575074";
export const whatsappLink = `https://wa.me/${whatsappNumber}`;
export const phoneHref = `tel:+${whatsappNumber}`;
/** +244 935 575 074 */
export const phoneDisplay = `+${whatsappNumber.slice(0, 3)} ${whatsappNumber.slice(3, 6)} ${whatsappNumber.slice(6, 9)} ${whatsappNumber.slice(9)}`;

export const socials: SocialLink[] = [
	{
		label: "LinkedIn",
		href: site.linkedin,
		icon: Linkedin,
	},
	{ label: "Instagram", href: site.instagram, icon: Instagram },
	{ label: "Facebook", href: site.facebook, icon: Facebook },
	{ label: "WhatsApp", href: whatsappLink, icon: MessageCircle },
];

export type ContactSubjectId =
	| "project"
	| "partnership"
	| "investment"
	| "career"
	| "press"
	| "other";

export interface ContactSubjectOption {
	id: ContactSubjectId;
	label: () => string;
}
