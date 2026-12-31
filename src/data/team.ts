/**
 * The people behind ORYNTT, shown on /sobre and on /equipa/$slug. The section
 * stays hidden while the list is empty. Photos go in /public/team as WebP
 * (square, at least 600 × 600).
 */

type Localized<T> = { pt: T; en: T };

interface TeamMemberInput {
	/** Optional override; by default the slug comes from the name. */
	slug?: string;
	name: string;
	role: Localized<string>;
	/** One or two sentences in the first person plural voice of the site. */
	bio: Localized<string>;
	/** Longer text for the profile page, one string per paragraph. */
	about?: Localized<string[]>;
	location?: string;
	photo?: string;
	/** Width = height of the square photo in px, used for the social card. */
	photoSize?: number;
	linkedin?: string;
	instagram?: string;
}

export interface TeamMember extends TeamMemberInput {
	/** URL segment for the profile page, e.g. /equipa/francisco-joao-pedro. */
	slug: string;
}

/** "Francisco João Pedro" → "francisco-joao-pedro". */
export function slugify(text: string) {
	return text
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

const members: TeamMemberInput[] = [
	{
		name: "Francisco João Pedro",
		role: {
			pt: "Fundador & Engenheiro de Software",
			en: "Founder & Software Engineer",
		},
		bio: {
			pt: "Fundou a ORYNTT e a Yennda, a plataforma que liga turistas a experiências em Angola. Desenha a arquitectura e acompanha cada projecto do primeiro esboço ao produto em produção.",
			en: "Founded ORYNTT and Yennda, the platform connecting travellers with experiences across Angola. Designs the architecture and follows every project from first sketch to production.",
		},
		about: {
			pt: [
				"Engenheiro de software e fundador, constrói produtos digitais a pensar nos problemas reais do mercado angolano. É fundador e CEO da Yennda, uma plataforma que reúne operadores turísticos e torna mais simples planear e reservar experiências em Angola.",
				"Na ORYNTT lidera a engenharia e o produto: da arquitectura ao código, do primeiro protótipo ao lançamento. Acredita que a inovação em Angola precisa de identidade, de investigação e de coragem para fazer diferente.",
			],
			en: [
				"A software engineer and founder who builds digital products around the real problems of the Angolan market. Founder and CEO of Yennda, a platform that brings tour operators together and makes it simpler to plan and book experiences in Angola.",
				"At ORYNTT, leads engineering and product: from architecture to code, from the first prototype to launch. Believes innovation in Angola needs identity, research and the courage to do things differently.",
			],
		},
		location: "Luanda, Angola",
		photo: "/team/francisco-joao-pedro.webp",
		photoSize: 396,
		linkedin: "https://www.linkedin.com/in/franciscojoaopedro/",
		instagram: "https://www.instagram.com/franciscojoaopedro.ao/",
	},
	{
		name: "Nelândio Manuel",
		role: {
			pt: "UI/UX Designer",
			en: "UI/UX Designer",
		},
		bio: {
			pt: "Designer UI/UX certificado pela Google e desenvolvedor web. Desenha as interfaces e os design systems dos nossos produtos, sempre com a realidade de Luanda em mente.",
			en: "Google-certified UI/UX designer and web developer. Designs the interfaces and design systems of our products, always with life in Luanda in mind.",
		},
		about: {
			pt: [
				"Designer UI/UX certificado pela Google e desenvolvedor web, trabalha no Figma do primeiro esboço ao design system completo, com modo claro e escuro, estados, fluxos e protótipos animados.",
				"Acredita que um produto angolano não tem de parecer “menos”: tem de parecer nosso. Por isso desenha a pensar em quem o vai usar, com pesquisa por pontos de referência, Multicaixa Express ao lado da carteira digital e preços claros do início ao fim.",
			],
			en: [
				"A Google-certified UI/UX designer and web developer who works in Figma from the first sketch to a complete design system, with light and dark modes, states, flows and animated prototypes.",
				"Believes an Angolan product does not have to look like “less”: it has to look like ours. So the design starts from the people who will use it, with search by landmarks, Multicaixa Express next to the digital wallet and clear prices from start to finish.",
			],
		},
		location: "Luanda, Angola",
		photo: "/team/nelandio-manuel.webp",
		photoSize: 400,
		linkedin: "https://www.linkedin.com/in/nel%C3%A2ndiomanuel/",
		instagram: "https://www.instagram.com/nelandio_manuel/",
	},
];

export const team: TeamMember[] = members.map((person) => ({
	...person,
	slug: person.slug ?? slugify(person.name),
}));

export const teamSlugs = team.map((person) => person.slug);

export function getTeamMember(slug: string) {
	return team.find((person) => person.slug === slug);
}

export function initials(name: string) {
	return name
		.split(" ")
		.map((part) => part.charAt(0))
		.slice(0, 2)
		.join("");
}
