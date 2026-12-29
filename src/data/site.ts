import {
	Github,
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
	url: "https://oryntt.ao",
	fullName: "ORYNTT Technologies",
	tagline: "Ideas into Impact.",
	email: "oryntt@yennda.ao",
	location: "Angola",
} as const;

/** Phone and WhatsApp, international format, digits only. */
export const whatsappNumber = "244935575074";
export const whatsappLink = `https://wa.me/${whatsappNumber}`;
export const phoneHref = `tel:+${whatsappNumber}`;
/** +244 935 575 074 */
export const phoneDisplay = `+${whatsappNumber.slice(0, 3)} ${whatsappNumber.slice(3, 6)} ${whatsappNumber.slice(6, 9)} ${whatsappNumber.slice(9)}`;

export const socials: SocialLink[] = [
	{ label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
	{ label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
	{ label: "GitHub", href: "https://github.com/", icon: Github },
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
