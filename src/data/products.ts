import type { Locale } from "#/paraglide/runtime";

/** live: in use · launching: waitlist / first release · soon: in development */
export type ProductStatus = "live" | "launching" | "soon";

interface ProductBase {
	slug: string;
	name: string;
	href: string | null;
	/** Domain shown in the mock browser bar. */
	domain: string | null;
	status: ProductStatus;
	/** Desktop screenshot (1280×800), served from /public. */
	web: string | null;
	/** Mobile screenshot (portrait), served from /public. */
	mobile: string | null;
	/** The product's own brand colour, used for the card's light. */
	accent: string;
}

interface ProductCopy {
	category: string;
	description: string;
	tag: string;
}

export type Product = ProductBase & ProductCopy;

/** Locale-independent facts. The order here is the order on the page. */
const base: ProductBase[] = [
	{
		slug: "mona",
		name: "Mona",
		href: "https://www.mona.ao",
		domain: "mona.ao",
		status: "live",
		web: "/projects/mona-web.jpg",
		mobile: "/projects/mona-mobile.jpg",
		accent: "#5fb89a",
	},
	{
		slug: "ondjango",
		name: "Ondjango Pay",
		href: "https://ondjango-pay.vercel.app/",
		domain: "ondjango-pay.vercel.app",
		status: "live",
		web: "/projects/ondjango-web.jpg",
		mobile: "/projects/ondjango-mobile.jpg",
		accent: "#0ea5d0",
	},
	{
		slug: "yennda",
		name: "Yennda",
		href: "https://yennda.ao",
		domain: "yennda.ao",
		status: "live",
		web: null,
		mobile: "/projects/yennda-mobile.jpg",
		accent: "#ea5a1f",
	},
	{
		slug: "tuntuka",
		name: "Tuntuka",
		href: "https://tuntuka.vercel.app/sobre",
		domain: "tuntuka.vercel.app",
		status: "live",
		web: "/projects/tuntuka-web.jpg",
		mobile: "/projects/tuntuka-mobile.jpg",
		accent: "#10b981",
	},
	{
		slug: "buques",
		name: "buquês.ao",
		href: "https://buques.ao",
		domain: "buques.ao",
		status: "launching",
		web: "/projects/buques-web.jpg",
		mobile: "/projects/buques-mobile.jpg",
		accent: "#d63384",
	},
	{
		slug: "cloud",
		name: "ORYNTH Cloud",
		href: "https://legendary-taiyaki-ca4e5f.netlify.app/",
		domain: "orynth.ao",
		status: "live",
		web: "/projects/cloud-web.jpg",
		mobile: "/projects/cloud-mobile.jpg",
		accent: "#2dd4bf",
	},
	{
		slug: "studio",
		name: "Oryntt Studio",
		href: "https://oryntt-studio.vercel.app/",
		domain: "oryntt-studio.vercel.app",
		status: "live",
		web: "/projects/studio-web.jpg",
		mobile: "/projects/studio-mobile.jpg",
		accent: "#7c5cff",
	},
	{
		slug: "panelaxpress",
		name: "PanelaXpress",
		href: "https://kudialanding.netlify.app/",
		domain: "panelaxpress",
		status: "launching",
		web: "/projects/panelaxpress-web.jpg",
		mobile: "/projects/panelaxpress-mobile.jpg",
		accent: "#fbbf24",
	},
	{
		slug: "gac",
		name: "GAC",
		href: null,
		domain: null,
		status: "soon",
		web: null,
		mobile: null,
		accent: "#14c8e0",
	},
];

const copy: Record<Locale, Record<string, ProductCopy>> = {
	pt: {
		mona: {
			category: "Comércio digital",
			description:
				"O mercado de Angola, em vídeo. Vê o produto nas mãos de quem vende, compara preços em kwanzas e compra com confiança.",
			tag: "Comércio com confiança",
		},
		ondjango: {
			category: "Pagamentos digitais",
			description:
				"Um gateway de pagamentos para Angola: uma só integração para Multicaixa, referências e pagamentos móveis.",
			tag: "Pagar sem barreiras",
		},
		yennda: {
			category: "Turismo e experiências",
			description:
				"Ligamos pessoas a destinos, experiências e serviços turísticos em Angola.",
			tag: "Descubra Angola",
		},
		tuntuka: {
			category: "Trabalho por hora",
			description:
				"Contrata-se por hora, não por mês. Vês quem está livre perto de ti e pagas só o tempo que usas.",
			tag: "O tempo tem valor",
		},
		buques: {
			category: "Flores e ocasiões",
			description:
				"Buquês de floristas verificados, entregues no dia e na hora certos, em Luanda. Sem procurar no Instagram, sem negociar no WhatsApp.",
			tag: "Pequenos gestos. Grandes emoções.",
		},
		cloud: {
			category: "Infraestrutura para empresas",
			description:
				"Email no domínio da empresa, domínios .ao e alojamento de sites. Faturado em kwanzas, com apoio em português.",
			tag: "Infraestrutura digital para empresas",
		},
		studio: {
			category: "Design e publicação de apps",
			description:
				"Transforma as capturas de ecrã de uma app em artes prontas para a Play Store e redes sociais. Para Windows e Web.",
			tag: "Das capturas às lojas",
		},
		panelaxpress: {
			category: "Comida de casa",
			description:
				"Funge, calulu e muamba de cozinhas do teu bairro, entregues a horas por um motoboy da própria cozinha. Começa no Kilamba.",
			tag: "Comida de casa, a horas",
		},
		gac: {
			category: "Gestão de condomínios",
			description:
				"Gestão de apartamentos e condomínios: residentes, cobranças e manutenção num só lugar.",
			tag: "Condomínios organizados",
		},
	},
	en: {
		mona: {
			category: "Digital commerce",
			description:
				"Angola's marketplace, on video. See the product in the seller's hands, compare prices in kwanzas and buy with confidence.",
			tag: "Commerce with confidence",
		},
		ondjango: {
			category: "Digital payments",
			description:
				"A payment gateway for Angola: one integration for Multicaixa, references and mobile payments.",
			tag: "Pay without barriers",
		},
		yennda: {
			category: "Tourism and experiences",
			description:
				"We connect people with destinations, experiences and tourism services in Angola.",
			tag: "Discover Angola",
		},
		tuntuka: {
			category: "Work by the hour",
			description:
				"Hire by the hour, not by the month. See who is free nearby and pay only for the time you use.",
			tag: "Time has value",
		},
		buques: {
			category: "Flowers and occasions",
			description:
				"Bouquets from verified florists, delivered on the right day and at the right time in Luanda.",
			tag: "Small gestures. Big emotions.",
		},
		cloud: {
			category: "Business infrastructure",
			description:
				"Email on your company's domain, .ao domains and website hosting. Billed in kwanzas, with support in Portuguese.",
			tag: "Digital infrastructure for business",
		},
		studio: {
			category: "App design and publishing",
			description:
				"Turns an app's screenshots into artwork ready for the Play Store and social media. For Windows and the Web.",
			tag: "From screenshots to stores",
		},
		panelaxpress: {
			category: "Home-cooked food",
			description:
				"Funge, calulu and muamba from kitchens in your neighbourhood, delivered on time by the kitchen's own rider. Starting in Kilamba.",
			tag: "Home cooking, on time",
		},
		gac: {
			category: "Condominium management",
			description:
				"Apartment and condominium management: residents, billing and maintenance in one place.",
			tag: "Organized condominiums",
		},
	},
};

export function getProducts(locale: Locale): Product[] {
	return base.map((product) => ({ ...product, ...copy[locale][product.slug] }));
}

export const productNames = base.map(({ name, href }) => ({ name, href }));

/** Screens for the marquee and the hero, without the copy. */
export const productScreens = base;
