import type { Locale } from "#/paraglide/runtime";

export type ServiceIcon = "mobile" | "api" | "web" | "pwa";

interface ServiceBase {
	/** URL segment: /servicos/{slug}. */
	slug: string;
	icon: ServiceIcon;
	/** Accent for the service's light. */
	accent: string;
	/** Technology ids (see data/tech.ts). */
	stack: string[];
	/** ORYNTT products built this way (see data/products.ts). */
	examples: string[];
}

export interface Faq {
	q: string;
	a: string;
}

interface ServiceCopy {
	name: string;
	/** One line, for cards and menus. */
	short: string;
	/** The page's lead and meta description. */
	lead: string;
	deliverables: { title: string; text: string }[];
	faq: Faq[];
}

export type Service = ServiceBase & ServiceCopy;

const base: ServiceBase[] = [
	{
		slug: "apps-moveis",
		icon: "mobile",
		accent: "#14c8e0",
		stack: [
			"react-native",
			"expo",
			"typescript",
			"android",
			"ios",
			"sqlite",
			"maplibre",
		],
		examples: ["panelaxpress", "tuntuka", "mona"],
	},
	{
		slug: "apis",
		icon: "api",
		accent: "#2fe0a0",
		stack: [
			"bun",
			"elysia",
			"hono",
			"go",
			"rust",
			"typescript",
			"zod",
			"postgresql",
			"drizzle",
			"better-auth",
			"redis",
			"livekit",
			"nginx",
			"linux",
		],
		examples: ["ondjango-pay", "orynth-cloud", "tuntuka"],
	},
	{
		slug: "sites",
		icon: "web",
		accent: "#5fa8ff",
		stack: [
			"react",
			"tanstack",
			"typescript",
			"vite",
			"tailwindcss",
			"gsap",
			"php",
			"nginx",
			"vercel",
			"cloudflare",
		],
		examples: ["buques", "orynth-cloud", "oryntt-studio"],
	},
	{
		slug: "pwa",
		icon: "pwa",
		accent: "#a78bfa",
		stack: ["pwa", "react", "typescript", "vite", "tanstack", "cloudflare"],
		examples: ["yennda", "buques"],
	},
];

const copy: Record<Locale, Record<string, ServiceCopy>> = {
	pt: {
		"apps-moveis": {
			name: "Apps móveis cross-platform",
			short: "Uma app para Android e iOS, a partir de uma só base de código.",
			lead: "Desenvolvemos apps móveis para Android e iOS com React Native e Expo: uma só base de código, desempenho nativo e publicação nas duas lojas.",
			deliverables: [
				{
					title: "Android e iOS de uma vez",
					text: "Uma base de código, duas lojas. Menos custo e versões sempre iguais.",
				},
				{
					title: "Funciona com rede fraca",
					text: "Dados guardados no telemóvel e sincronizados quando a ligação volta.",
				},
				{
					title: "Notificações e mapas",
					text: "Notificações push, localização e mapas integrados na experiência.",
				},
				{
					title: "Pagamentos locais",
					text: "Multicaixa Express, referências e pagamentos móveis dentro da app.",
				},
				{
					title: "Publicação nas lojas",
					text: "Tratamos da Google Play e da App Store, das artes às revisões.",
				},
				{
					title: "Actualizações rápidas",
					text: "Correcções enviadas pelo ar, sem esperar por uma nova versão na loja.",
				},
			],
			faq: [
				{
					q: "Uma só app serve para Android e iOS?",
					a: "Sim. Com React Native e Expo escrevemos uma base de código que gera as duas apps, com acesso à câmara, localização, notificações e restantes recursos do telemóvel.",
				},
				{
					q: "Podemos começar só com Android?",
					a: "Sim. Muitos dos nossos produtos lançam primeiro em Android, que é a maioria dos telemóveis em Angola, e a versão iOS sai da mesma base quando fizer sentido.",
				},
				{
					q: "Quem publica a app nas lojas?",
					a: "Nós. Preparamos as contas, as artes, as descrições e acompanhamos a revisão da Google Play e da App Store.",
				},
			],
		},
		apis: {
			name: "APIs e integrações",
			short: "Backends tipados, autenticação, pagamentos e tempo real.",
			lead: "Construímos APIs e backends rápidos e tipados de ponta a ponta, com autenticação, integrações de pagamento, tempo real e documentação para quem as vai usar.",
			deliverables: [
				{
					title: "APIs REST documentadas",
					text: "Contratos claros, validação de dados e documentação para a sua equipa ou parceiros.",
				},
				{
					title: "Autenticação e permissões",
					text: "Contas, sessões, papéis e acesso seguro aos dados.",
				},
				{
					title: "Integrações de pagamento",
					text: "Multicaixa, referências e pagamentos móveis, com webhooks e reconciliação.",
				},
				{
					title: "Tempo real",
					text: "Estados em directo, voz e vídeo quando o produto precisa.",
				},
				{
					title: "Base de dados bem desenhada",
					text: "PostgreSQL com migrações versionadas e dados geográficos quando é preciso.",
				},
				{
					title: "Pronto para crescer",
					text: "Cache, filas e contentores para aguentar mais utilizadores sem reescrever.",
				},
			],
			faq: [
				{
					q: "Podem integrar com sistemas que já temos?",
					a: "Sim. Ligamo-nos a ERPs, bancos, provedores de pagamento e serviços externos por API, webhooks ou ficheiros, conforme o que o sistema oferecer.",
				},
				{
					q: "Fazem integração com Multicaixa?",
					a: "Sim. Construímos o Ondjango Pay, um gateway que junta Multicaixa, referências e pagamentos móveis numa só integração.",
				},
				{
					q: "A API vem com documentação?",
					a: "Sim. Cada API é entregue com documentação e exemplos, para que outra equipa a possa usar sem depender de nós.",
				},
			],
		},
		sites: {
			name: "Sites e landing pages",
			short: "Sites rápidos, bonitos e encontráveis no Google.",
			lead: "Criamos sites institucionais e landing pages rápidos, bilingues e optimizados para o Google, com design próprio e animações que contam a história do produto.",
			deliverables: [
				{
					title: "Design à medida",
					text: "Uma identidade própria, não um modelo igual a mil outros.",
				},
				{
					title: "SEO técnico",
					text: "Títulos, metadados, dados estruturados, sitemap e páginas renderizadas no servidor.",
				},
				{
					title: "Rápido no telemóvel",
					text: "Imagens optimizadas e código leve para ligações móveis em Angola.",
				},
				{
					title: "Português e inglês",
					text: "Conteúdo em várias línguas com URLs próprias para cada uma.",
				},
				{
					title: "Animações com propósito",
					text: "Movimento que guia a leitura, respeitando quem prefere menos animação.",
				},
				{
					title: "Alojamento incluído",
					text: "Publicação com HTTPS, CDN e domínio .ao configurados.",
				},
			],
			faq: [
				{
					q: "O site vai aparecer no Google?",
					a: "Construímos cada página para ser lida pelos motores de busca: conteúdo renderizado no servidor, metadados, dados estruturados e sitemap. O posicionamento depende também do conteúdo e da concorrência.",
				},
				{
					q: "Podemos editar os textos depois?",
					a: "Sim. Definimos consigo a forma de actualizar o conteúdo, desde ficheiros simples a um painel de gestão.",
				},
				{
					q: "Tratam do domínio e do alojamento?",
					a: "Sim. Registamos o domínio .ao, configuramos o email profissional e publicamos o site com HTTPS através do ORYNTH Cloud ou do serviço que preferir.",
				},
			],
		},
		pwa: {
			name: "Progressive Web Apps",
			short:
				"Uma app que se instala a partir do browser, sem passar pelas lojas.",
			lead: "Desenvolvemos Progressive Web Apps: aplicações que se abrem com um link, instalam-se no ecrã inicial, funcionam com rede fraca e enviam notificações, sem passar pelas lojas.",
			deliverables: [
				{
					title: "Instalável",
					text: "Um toque para adicionar ao ecrã inicial, com ícone e ecrã de arranque próprios.",
				},
				{
					title: "Funciona offline",
					text: "Os ecrãs principais abrem mesmo sem rede e sincronizam quando a ligação volta.",
				},
				{
					title: "Notificações push",
					text: "Avisos no telemóvel e no computador, como numa app nativa.",
				},
				{
					title: "Partilha por link",
					text: "Chega a quem precisa por WhatsApp, SMS ou QR code, sem downloads pesados.",
				},
				{
					title: "Sem esperar pelas lojas",
					text: "Cada actualização chega ao utilizador no momento em que a publicamos.",
				},
				{
					title: "Um só código",
					text: "A mesma aplicação no Android, iPhone e computador.",
				},
			],
			faq: [
				{
					q: "Qual a diferença entre uma PWA e uma app nativa?",
					a: "A PWA abre-se num link e instala-se a partir do browser, sem lojas nem downloads grandes. Uma app nativa tem acesso mais profundo ao telemóvel. Ajudamos a escolher conforme o produto.",
				},
				{
					q: "Funciona no iPhone?",
					a: "Sim. No iPhone instala-se pelo menu Partilhar e, nas versões recentes do iOS, também recebe notificações.",
				},
				{
					q: "Pode depois virar app nas lojas?",
					a: "Sim. Como usamos React em ambos, boa parte do trabalho passa para uma app nativa quando o produto precisar.",
				},
			],
		},
	},
	en: {
		"apps-moveis": {
			name: "Cross-platform mobile apps",
			short: "One app for Android and iOS, from a single codebase.",
			lead: "We build mobile apps for Android and iOS with React Native and Expo: one codebase, native performance and publishing on both stores.",
			deliverables: [
				{
					title: "Android and iOS at once",
					text: "One codebase, two stores. Lower cost and versions that always match.",
				},
				{
					title: "Works on weak networks",
					text: "Data kept on the phone and synced when the connection returns.",
				},
				{
					title: "Notifications and maps",
					text: "Push notifications, location and maps built into the experience.",
				},
				{
					title: "Local payments",
					text: "Multicaixa Express, references and mobile payments inside the app.",
				},
				{
					title: "Store publishing",
					text: "We handle Google Play and the App Store, from artwork to reviews.",
				},
				{
					title: "Fast updates",
					text: "Fixes shipped over the air, without waiting for a new store release.",
				},
			],
			faq: [
				{
					q: "Does one app work on Android and iOS?",
					a: "Yes. With React Native and Expo we write one codebase that builds both apps, with access to the camera, location, notifications and the rest of the phone.",
				},
				{
					q: "Can we start with Android only?",
					a: "Yes. Many of our products launch on Android first, which most phones in Angola run, and the iOS version comes from the same codebase when it makes sense.",
				},
				{
					q: "Who publishes the app on the stores?",
					a: "We do. We set up the accounts, artwork and descriptions and follow the Google Play and App Store reviews.",
				},
			],
		},
		apis: {
			name: "APIs and integrations",
			short: "Typed backends, authentication, payments and real time.",
			lead: "We build fast APIs and backends, typed end to end, with authentication, payment integrations, real time and documentation for whoever will use them.",
			deliverables: [
				{
					title: "Documented REST APIs",
					text: "Clear contracts, data validation and documentation for your team or partners.",
				},
				{
					title: "Authentication and permissions",
					text: "Accounts, sessions, roles and secure access to data.",
				},
				{
					title: "Payment integrations",
					text: "Multicaixa, references and mobile payments, with webhooks and reconciliation.",
				},
				{
					title: "Real time",
					text: "Live status, voice and video when the product needs it.",
				},
				{
					title: "A well-designed database",
					text: "PostgreSQL with versioned migrations and geographic data when needed.",
				},
				{
					title: "Ready to grow",
					text: "Caching, queues and containers to handle more users without a rewrite.",
				},
			],
			faq: [
				{
					q: "Can you integrate with systems we already have?",
					a: "Yes. We connect to ERPs, banks, payment providers and external services by API, webhooks or files, depending on what the system offers.",
				},
				{
					q: "Do you integrate with Multicaixa?",
					a: "Yes. We built Ondjango Pay, a gateway that brings Multicaixa, references and mobile payments into one integration.",
				},
				{
					q: "Does the API come with documentation?",
					a: "Yes. Every API ships with documentation and examples, so another team can use it without depending on us.",
				},
			],
		},
		sites: {
			name: "Websites and landing pages",
			short: "Fast, beautiful websites that people find on Google.",
			lead: "We create company websites and landing pages that are fast, bilingual and optimised for Google, with their own design and motion that tells the product's story.",
			deliverables: [
				{
					title: "Custom design",
					text: "An identity of your own, not a template shared with a thousand others.",
				},
				{
					title: "Technical SEO",
					text: "Titles, metadata, structured data, sitemap and server-rendered pages.",
				},
				{
					title: "Fast on phones",
					text: "Optimised images and light code for mobile connections in Angola.",
				},
				{
					title: "Portuguese and English",
					text: "Content in several languages, each with its own URLs.",
				},
				{
					title: "Motion with purpose",
					text: "Movement that guides reading, respecting people who prefer less motion.",
				},
				{
					title: "Hosting included",
					text: "Published with HTTPS, a CDN and your .ao domain set up.",
				},
			],
			faq: [
				{
					q: "Will the site show up on Google?",
					a: "We build every page to be read by search engines: server-rendered content, metadata, structured data and a sitemap. Ranking also depends on content and competition.",
				},
				{
					q: "Can we edit the text later?",
					a: "Yes. We agree with you on how to update content, from simple files to a management panel.",
				},
				{
					q: "Do you handle the domain and hosting?",
					a: "Yes. We register the .ao domain, set up professional email and publish the site with HTTPS through ORYNTH Cloud or the service you prefer.",
				},
			],
		},
		pwa: {
			name: "Progressive Web Apps",
			short: "An app installed from the browser, without the stores.",
			lead: "We build Progressive Web Apps: apps that open from a link, install on the home screen, work on weak networks and send notifications, without going through the stores.",
			deliverables: [
				{
					title: "Installable",
					text: "One tap to add to the home screen, with its own icon and splash screen.",
				},
				{
					title: "Works offline",
					text: "Key screens open without a network and sync when the connection returns.",
				},
				{
					title: "Push notifications",
					text: "Alerts on phones and computers, like a native app.",
				},
				{
					title: "Shared by link",
					text: "Reaches people by WhatsApp, SMS or QR code, without heavy downloads.",
				},
				{
					title: "No store waiting",
					text: "Every update reaches users the moment we publish it.",
				},
				{
					title: "One codebase",
					text: "The same app on Android, iPhone and desktop.",
				},
			],
			faq: [
				{
					q: "What is the difference between a PWA and a native app?",
					a: "A PWA opens from a link and installs from the browser, with no stores or big downloads. A native app has deeper access to the phone. We help you choose based on the product.",
				},
				{
					q: "Does it work on iPhone?",
					a: "Yes. On iPhone it installs from the Share menu and, on recent iOS versions, it receives notifications too.",
				},
				{
					q: "Can it become a store app later?",
					a: "Yes. Since we use React for both, much of the work carries over to a native app when the product needs it.",
				},
			],
		},
	},
};

export function getServices(locale: Locale): Service[] {
	return base.map((s) => ({ ...s, ...copy[locale][s.slug] }));
}

export function getService(locale: Locale, slug: string): Service | undefined {
	const s = base.find((x) => x.slug === slug);
	return s ? { ...s, ...copy[locale][slug] } : undefined;
}

export const serviceSlugs = base.map((s) => s.slug);

export interface Included {
	title: string;
	text: string;
	tech: string[];
}

/** What every client project gets, whatever the service. */
export const includedContent: Record<Locale, Included[]> = {
	pt: [
		{
			title: "Código revisto",
			text: "Agentes de IA aceleram o trabalho; pessoas revêem cada alteração.",
			tech: ["claude-code", "codex", "github"],
		},
		{
			title: "Publicação contínua",
			text: "Testes e publicação automáticos em cada alteração.",
			tech: ["github-actions", "docker"],
		},
		{
			title: "Monitorização",
			text: "Logs, métricas e alertas desde o primeiro dia em produção.",
			tech: ["opentelemetry", "grafana"],
		},
		{
			title: "Acompanhamento",
			text: "Continuamos depois do lançamento, a medir e a melhorar.",
			tech: [],
		},
	],
	en: [
		{
			title: "Reviewed code",
			text: "AI agents speed up the work; people review every change.",
			tech: ["claude-code", "codex", "github"],
		},
		{
			title: "Continuous delivery",
			text: "Automatic tests and deploys on every change.",
			tech: ["github-actions", "docker"],
		},
		{
			title: "Monitoring",
			text: "Logs, metrics and alerts from day one in production.",
			tech: ["opentelemetry", "grafana"],
		},
		{
			title: "Ongoing support",
			text: "We stay after launch, measuring and improving.",
			tech: [],
		},
	],
};
