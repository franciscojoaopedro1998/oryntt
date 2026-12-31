import type { Locale } from "#/paraglide/runtime";

/** live: in use · launching: waitlist / first release · soon: in development */
export type ProductStatus = "live" | "launching" | "soon";

interface ProductBase {
	/** URL segment of the product page: /produtos/{slug}. */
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
	/** Where it runs. Proper names, not translated. */
	platforms: string[];
	/** Store listings of the product's apps, shown on the product page. */
	apps?: { name: string; store: string; href: string }[];
}

interface ProductCopy {
	category: string;
	/** One or two sentences, used on cards and as the meta description. */
	description: string;
	tag: string;
	/** The longer story on the product page. */
	story: string;
	/** What it does, in short points, on the product page. */
	highlights: string[];
}

export type Product = ProductBase & ProductCopy;

/** Locale-independent facts. The order here is the order on the site. */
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
		platforms: ["Web", "Android", "iOS"],
	},
	{
		slug: "ondjango-pay",
		name: "Ondjango Pay",
		href: "https://ondjango-pay.vercel.app/",
		domain: "ondjango-pay.vercel.app",
		status: "live",
		web: "/projects/ondjango-web.jpg",
		mobile: "/projects/ondjango-mobile.jpg",
		accent: "#0ea5d0",
		platforms: ["API", "Web"],
	},
	{
		slug: "yennda",
		name: "Yennda",
		href: "https://www.yennda.ao",
		domain: "yennda.ao",
		status: "live",
		web: null,
		mobile: "/projects/yennda-mobile.jpg",
		accent: "#ea5a1f",
		platforms: ["Web", "PWA"],
	},
	{
		slug: "widei",
		name: "Wi Dei!",
		href: "https://widei.oryntt.xyz",
		domain: "widei.oryntt.xyz",
		status: "launching",
		web: "/projects/widei-web.jpg",
		mobile: "/projects/widei-mobile.jpg",
		accent: "#3b82f6",
		platforms: ["Android", "Web"],
		apps: [
			{
				name: "Wi Dei!",
				store: "Google Play",
				href: "https://play.google.com/store/apps/details?id=app.widei.ao",
			},
			{
				name: "Wi Dei! Driver",
				store: "Google Play",
				href: "https://play.google.com/store/apps/details?id=widei.driver.ao",
			},
		],
	},
	{
		slug: "menuqr",
		name: "menuqr.ao",
		href: "https://www.menuqr.ao",
		domain: "menuqr.ao",
		status: "live",
		web: "/projects/menuqr-web.jpg",
		mobile: "/projects/menuqr-mobile.jpg",
		accent: "#f2784b",
		platforms: ["Web", "PWA"],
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
		platforms: ["Web", "Android"],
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
		platforms: ["Web"],
	},
	{
		slug: "orynth-cloud",
		name: "ORYNTH Cloud",
		href: "https://legendary-taiyaki-ca4e5f.netlify.app/",
		domain: "orynth.ao",
		status: "live",
		web: "/projects/cloud-web.jpg",
		mobile: "/projects/cloud-mobile.jpg",
		accent: "#2dd4bf",
		platforms: ["Web"],
	},
	{
		slug: "oryntt-studio",
		name: "Oryntt Studio",
		href: "https://oryntt-studio.vercel.app/",
		domain: "oryntt-studio.vercel.app",
		status: "live",
		web: "/projects/studio-web.jpg",
		mobile: "/projects/studio-mobile.jpg",
		accent: "#7c5cff",
		platforms: ["Windows", "Web"],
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
		platforms: ["Android"],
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
		platforms: ["Web"],
	},
];

const copy: Record<Locale, Record<string, ProductCopy>> = {
	pt: {
		mona: {
			category: "Comércio digital",
			description:
				"O mercado de Angola, em vídeo. Vê o produto nas mãos de quem vende, compara preços em kwanzas e compra com confiança.",
			tag: "Comércio com confiança",
			story:
				"Comprar online em Angola ainda passa muito por fotos tiradas da internet e conversas longas no WhatsApp. A Mona mostra o produto em vídeo, nas mãos de quem o vende, com lojas organizadas por categoria e preços claros em kwanzas.",
			highlights: [
				"Produtos apresentados em vídeo e em directo",
				"Lojas e categorias para explorar",
				"Preços em kwanzas, fáceis de comparar",
				"Entregas em todo o país",
			],
		},
		"ondjango-pay": {
			category: "Pagamentos digitais",
			description:
				"Um gateway de pagamentos para Angola: uma só integração para Multicaixa, referências e pagamentos móveis.",
			tag: "Pagar sem barreiras",
			story:
				"Cada meio de pagamento em Angola tem a sua integração, as suas regras e o seu relatório. O Ondjango Pay junta-os numa só camada entre a aplicação e os provedores, para que uma loja, uma escola ou uma clínica aceite pagamentos sem reescrever código.",
			highlights: [
				"Uma integração para Multicaixa, referências e pagamentos móveis",
				"Orquestração, webhooks e reconciliação",
				"Sandbox para programadores",
				"Sem custos de setup",
			],
		},
		yennda: {
			category: "Turismo e experiências",
			description:
				"Ligamos pessoas a destinos, experiências e serviços turísticos em Angola.",
			tag: "Descubra Angola",
			story:
				"Angola tem paisagens e cultura que pouca gente conhece por falta de informação organizada. O Yennda reúne destinos, alojamento, passeios, restaurantes e transporte num só lugar, para planear uma viagem pelo país a partir do telemóvel.",
			highlights: [
				"Destinos e experiências em todo o país",
				"Alojamento, passeios, restaurantes e transporte",
				"Pensado para o telemóvel",
				"Notificações de novidades e mensagens",
			],
		},
		widei: {
			category: "Mobilidade",
			description:
				"Uma app de táxi em Luanda com um agente de inteligência artificial: dizes para onde queres ir, por voz ou por texto, e ele mostra o preço, chama um motorista verificado e acompanha-te até ao destino.",
			tag: "Não chamas um táxi. Conversas.",
			story:
				"Pedir um táxi em Luanda ainda passa por formulários, chamadas e muito saldo gasto entre motorista e passageiro. No Wi Dei! basta dizer «leva-me ao Kilamba»: o agente entende, mostra o preço antes e nada acontece sem o teu «sim». O preço vem sempre do sistema, com regras claras, nunca da IA. Os motoristas têm a sua própria app, o Wi Dei! Driver, com pedidos claros, ganhos à vista e um copiloto por voz.",
			highlights: [
				"Pedidos por voz ou por texto, com o preço antes de confirmar",
				"Motoristas verificados com BI, carta e prova de vida",
				"Passe Wi Dei! com QR que muda a cada minuto",
				"Viagens agendadas, várias paragens e viagens para outra pessoa",
				"Motorista para o dia todo, do Económico ao Executivo",
				"App própria para motoristas, com copiloto por voz",
			],
		},
		menuqr: {
			category: "Restauração",
			description:
				"Menu digital, pedidos pela mesa e cozinha ligada, para restaurantes em Angola. O cliente pede pelo QR da mesa, a cozinha recebe tudo certo e a sala fica organizada.",
			tag: "O seu menu. O seu ritmo.",
			story:
				"Num sábado cheio, há mesas à espera do empregado para pedir, papéis com letra ilegível e pratos trocados. Com a menuqr.ao o cliente lê o QR da mesa e vê o menu com fotos e preços, sem instalar nada. O pedido chega direito à cozinha, num tablet ou PC, e o dono acompanha vendas, horas de pico e margens em tempo real.",
			highlights: [
				"Menu com fotos e preços, sem instalar nada",
				"Pedidos pela mesa, com mesa partilhada e divisão da conta",
				"Cozinha no tablet ou PC, com alertas e tempos por cor",
				"App da sala para chamadas, pedidos e fecho de conta",
				"Vendas, horas de pico e engenharia de menu em tempo real",
				"Planos em kwanzas, sem taxas por pedido",
			],
		},
		tuntuka: {
			category: "Trabalho por hora",
			description:
				"Contrata-se por hora, não por mês. Vês quem está livre perto de ti e pagas só o tempo que usas.",
			tag: "O tempo tem valor",
			story:
				"Muita gente tem horas livres e muita gente precisa de ajuda só por umas horas. O Tuntuka junta os dois: quem precisa diz de que horas precisa, vê quem está livre perto e paga só o tempo usado. Quem tem tempo publica as horas e o valor da sua hora.",
			highlights: [
				"Mínimo de uma hora",
				"Sem mensalidade",
				"Pagamento só depois do trabalho feito",
				"Levantamentos a partir de 5 000 Kz",
			],
		},
		buques: {
			category: "Flores e ocasiões",
			description:
				"Buquês de floristas verificados, entregues no dia e na hora certos, em Luanda. Sem procurar no Instagram, sem negociar no WhatsApp.",
			tag: "Pequenos gestos. Grandes emoções.",
			story:
				"Num aniversário ou num pedido de desculpas, a hora conta tanto como as flores. No buquês.ao escolhe-se o buquê, diz-se o dia e a hora, e o florista trata do resto. A data e a hora são o produto.",
			highlights: [
				"Floristas verificados",
				"Preço claro, sem negociação",
				"Entrega com código de confirmação",
				"Funciona no telemóvel, a partir de um link",
			],
		},
		"orynth-cloud": {
			category: "Infraestrutura para empresas",
			description:
				"Email no domínio da empresa, domínios .ao e alojamento de sites. Faturado em kwanzas, com apoio em português.",
			tag: "Infraestrutura digital para empresas",
			story:
				"Uma empresa precisa de um email profissional, de um domínio e de um site que funcionem sem dores de cabeça. O ORYNTH Cloud trata dos três, configurados por especialistas, faturados em kwanzas e pagos por transferência bancária.",
			highlights: [
				"Email no domínio da empresa, com SPF, DKIM e DMARC",
				"Registo de domínios .ao e .co.ao",
				"Alojamento de sites com HTTPS",
				"Preços em kwanzas e apoio local",
			],
		},
		"oryntt-studio": {
			category: "Design e publicação de apps",
			description:
				"Transforma as capturas de ecrã de uma app em artes prontas para a Play Store e redes sociais. Para Windows e Web.",
			tag: "Das capturas às lojas",
			story:
				"Publicar uma app exige artes para a loja e para as redes, e fazê-las à mão leva horas. No Oryntt Studio larga-se os ecrãs da app e sai o kit pronto a publicar, com modelos de story e post.",
			highlights: [
				"Modelos de story e post em 1080 × 1920",
				"Kit para a Google Play",
				"Exportação em ZIP",
				"Gratuito para Windows 10 e 11, funciona offline",
			],
		},
		panelaxpress: {
			category: "Comida de casa",
			description:
				"Funge, calulu e muamba de cozinhas do teu bairro, entregues a horas por um motoboy da própria cozinha. Começa no Kilamba.",
			tag: "Comida de casa, a horas",
			story:
				"Há cozinheiras e cozinheiros em cada bairro a fazer comida de casa a sério. O PanelaXpress liga-os a quem vive perto: pede-se na app e um motoboy da própria cozinha leva a comida até ao prédio.",
			highlights: [
				"Pedes até às 17h e recebes entre as 18h30 e as 20h30",
				"Multicaixa Express, referência ou dinheiro",
				"Cozinhas e motoboys registados",
				"Primeiro no Kilamba, primeiro para Android",
			],
		},
		gac: {
			category: "Gestão de condomínios",
			description:
				"Gestão de apartamentos e condomínios: residentes, cobranças e manutenção num só lugar.",
			tag: "Condomínios organizados",
			story:
				"Gerir um condomínio ainda se faz com cadernos, folhas de cálculo e grupos de mensagens. O GAC reúne residentes, cobranças e pedidos de manutenção num só lugar.",
			highlights: [
				"Registo de residentes e fracções",
				"Cobranças e quotas",
				"Pedidos de manutenção",
			],
		},
	},
	en: {
		mona: {
			category: "Digital commerce",
			description:
				"Angola's marketplace, on video. See the product in the seller's hands, compare prices in kwanzas and buy with confidence.",
			tag: "Commerce with confidence",
			story:
				"Buying online in Angola still means photos taken from the internet and long WhatsApp chats. Mona shows the product on video, in the hands of the person selling it, with shops organised by category and clear prices in kwanzas.",
			highlights: [
				"Products shown on video and live",
				"Shops and categories to explore",
				"Prices in kwanzas, easy to compare",
				"Delivery across the country",
			],
		},
		"ondjango-pay": {
			category: "Digital payments",
			description:
				"A payment gateway for Angola: one integration for Multicaixa, references and mobile payments.",
			tag: "Pay without barriers",
			story:
				"Every payment method in Angola has its own integration, rules and reports. Ondjango Pay brings them into one layer between the app and the providers, so a shop, a school or a clinic can take payments without rewriting code.",
			highlights: [
				"One integration for Multicaixa, references and mobile payments",
				"Orchestration, webhooks and reconciliation",
				"Developer sandbox",
				"No setup fees",
			],
		},
		yennda: {
			category: "Tourism and experiences",
			description:
				"We connect people with destinations, experiences and tourism services in Angola.",
			tag: "Discover Angola",
			story:
				"Angola has landscapes and culture few people know about, for lack of organised information. Yennda brings destinations, stays, tours, restaurants and transport into one place, to plan a trip around the country from your phone.",
			highlights: [
				"Destinations and experiences across the country",
				"Stays, tours, restaurants and transport",
				"Built for the phone",
				"Notifications for news and messages",
			],
		},
		widei: {
			category: "Mobility",
			description:
				"A taxi app for Luanda with an AI agent: say where you want to go, by voice or text, and it shows the price, calls a verified driver and stays with you to the destination.",
			tag: "Don't call a taxi. Talk to one.",
			story:
				"Getting a taxi in Luanda still means forms, phone calls and a lot of airtime spent between driver and passenger. With Wi Dei! you just say “take me to Kilamba”: the agent understands, shows the price up front and nothing happens without your “yes”. The price always comes from the system, with clear rules, never from the AI. Drivers have their own app, Wi Dei! Driver, with clear requests, earnings in view and a voice co-pilot.",
			highlights: [
				"Requests by voice or text, with the price before you confirm",
				"Drivers verified with ID, licence and proof of life",
				"Wi Dei! Pass with a QR code that changes every minute",
				"Scheduled rides, multiple stops and rides for someone else",
				"A driver for the whole day, from Economy to Executive",
				"A dedicated driver app with a voice co-pilot",
			],
		},
		menuqr: {
			category: "Restaurants",
			description:
				"A digital menu, table ordering and a connected kitchen for restaurants in Angola. Guests order from the table's QR code, the kitchen gets every order right and the floor stays organised.",
			tag: "Your menu. Your pace.",
			story:
				"On a busy Saturday, tables wait for a waiter to order, slips are hard to read and dishes get mixed up. With menuqr.ao the guest scans the table's QR code and sees the menu with photos and prices, with nothing to install. The order goes straight to the kitchen, on a tablet or PC, and the owner follows sales, peak hours and margins in real time.",
			highlights: [
				"A menu with photos and prices, nothing to install",
				"Table ordering, with a shared table and split bills",
				"Kitchen on a tablet or PC, with alerts and colour timers",
				"A floor app for calls, orders and closing the bill",
				"Sales, peak hours and menu engineering in real time",
				"Plans in kwanzas, with no per-order fees",
			],
		},
		tuntuka: {
			category: "Work by the hour",
			description:
				"Hire by the hour, not by the month. See who is free nearby and pay only for the time you use.",
			tag: "Time has value",
			story:
				"Many people have free hours and many people need help for just a few hours. Tuntuka brings them together: you say which hours you need, see who is free nearby and pay only for the time used. People with time publish their hours and their hourly rate.",
			highlights: [
				"One hour minimum",
				"No monthly fee",
				"Payment only after the work is done",
				"Withdrawals from 5,000 Kz",
			],
		},
		buques: {
			category: "Flowers and occasions",
			description:
				"Bouquets from verified florists, delivered on the right day and at the right time in Luanda.",
			tag: "Small gestures. Big emotions.",
			story:
				"For a birthday or an apology, the time matters as much as the flowers. On buquês.ao you pick a bouquet, say the day and the time, and the florist does the rest. The date and time are the product.",
			highlights: [
				"Verified florists",
				"Clear prices, no haggling",
				"Delivery with a confirmation code",
				"Works on the phone, from a link",
			],
		},
		"orynth-cloud": {
			category: "Business infrastructure",
			description:
				"Email on your company's domain, .ao domains and website hosting. Billed in kwanzas, with support in Portuguese.",
			tag: "Digital infrastructure for business",
			story:
				"A company needs professional email, a domain and a website that just work. ORYNTH Cloud handles all three, set up by specialists, billed in kwanzas and paid by bank transfer.",
			highlights: [
				"Email on your domain, with SPF, DKIM and DMARC",
				".ao and .co.ao domain registration",
				"Website hosting with HTTPS",
				"Prices in kwanzas and local support",
			],
		},
		"oryntt-studio": {
			category: "App design and publishing",
			description:
				"Turns an app's screenshots into artwork ready for the Play Store and social media. For Windows and the Web.",
			tag: "From screenshots to stores",
			story:
				"Publishing an app needs artwork for the store and for social media, and making it by hand takes hours. In Oryntt Studio you drop in the app's screens and get a kit ready to publish, with story and post templates.",
			highlights: [
				"Story and post templates at 1080 × 1920",
				"Google Play kit",
				"ZIP export",
				"Free for Windows 10 and 11, works offline",
			],
		},
		panelaxpress: {
			category: "Home-cooked food",
			description:
				"Funge, calulu and muamba from kitchens in your neighbourhood, delivered on time by the kitchen's own rider. Starting in Kilamba.",
			tag: "Home cooking, on time",
			story:
				"Every neighbourhood has cooks making real home food. PanelaXpress connects them with people who live nearby: you order in the app and a rider from the kitchen itself brings the food to your building.",
			highlights: [
				"Order by 5pm, receive between 6:30 and 8:30pm",
				"Multicaixa Express, reference or cash",
				"Registered kitchens and riders",
				"Kilamba first, Android first",
			],
		},
		gac: {
			category: "Condominium management",
			description:
				"Apartment and condominium management: residents, billing and maintenance in one place.",
			tag: "Organized condominiums",
			story:
				"Running a condominium still happens in notebooks, spreadsheets and group chats. GAC brings residents, billing and maintenance requests into one place.",
			highlights: [
				"Residents and units",
				"Billing and fees",
				"Maintenance requests",
			],
		},
	},
};

export function getProducts(locale: Locale): Product[] {
	return base.map((product) => ({ ...product, ...copy[locale][product.slug] }));
}

export function getProduct(locale: Locale, slug: string): Product | undefined {
	const product = base.find((p) => p.slug === slug);
	return product ? { ...product, ...copy[locale][slug] } : undefined;
}

export const productSlugs = base.map((p) => p.slug);

/** Screens for the marquee and the hero, without the copy. */
export const productScreens = base;
