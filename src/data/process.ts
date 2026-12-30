import type { Locale } from "#/paraglide/runtime";

export interface ProcessStep {
	title: string;
	/** Typical length of the step. Indicative, not a promise. */
	duration: string;
	text: string;
	/** What the client has in hand at the end of the step. */
	output: string;
}

export interface TypicalTimeline {
	/** Service slug, for the link to its page. */
	service: string;
	label: string;
	range: string;
}

export interface ProcessContent {
	eyebrow: string;
	title: string;
	text: string;
	outputLabel: string;
	timelinesTitle: string;
	timelinesNote: string;
	steps: ProcessStep[];
	timelines: TypicalTimeline[];
}

/**
 * How a client project runs, from the first message to the work after launch.
 * Durations are typical ranges; the proposal fixes the real ones.
 */
export const processContent: Record<Locale, ProcessContent> = {
	pt: {
		eyebrow: "Como trabalhamos",
		title: "Do primeiro contacto ao produto em uso, sem surpresas.",
		text: "Cada projecto passa pelas mesmas cinco fases. Sabe sempre em que ponto estamos, o que vem a seguir e o que recebe no fim de cada uma.",
		outputLabel: "No fim recebe",
		timelinesTitle: "Prazos típicos",
		timelinesNote:
			"Valores indicativos para um primeiro lançamento. Os prazos reais ficam fechados na proposta.",
		steps: [
			{
				title: "Conversa",
				duration: "1 a 2 dias",
				text: "Conta-nos a ideia, o problema e para quem é. Dizemos com franqueza se faz sentido e por onde começar.",
				output: "Uma resposta clara e os próximos passos",
			},
			{
				title: "Descoberta e proposta",
				duration: "1 a 2 semanas",
				text: "Definimos o âmbito, as prioridades e a primeira versão a lançar. Desenhamos os ecrãs principais antes de escrever código.",
				output: "Proposta com âmbito, prazo e preço fechados",
			},
			{
				title: "Design e desenvolvimento",
				duration: "4 a 12 semanas",
				text: "Trabalhamos em ciclos curtos. A cada uma ou duas semanas tem uma versão nova para testar no telemóvel e no computador.",
				output: "Versões de teste e acompanhamento semanal",
			},
			{
				title: "Lançamento",
				duration: "1 semana",
				text: "Publicamos nas lojas e no seu domínio, ligamos a monitorização e acompanhamos de perto os primeiros dias de uso real.",
				output: "Produto publicado, acessos e documentação",
			},
			{
				title: "Suporte e evolução",
				duration: "Contínuo",
				text: "Corrigimos o que aparecer, medimos o uso e planeamos as melhorias seguintes consigo.",
				output: "Manutenção, relatórios e novas versões",
			},
		],
		timelines: [
			{
				service: "sites",
				label: "Site ou landing page",
				range: "2 a 4 semanas",
			},
			{ service: "pwa", label: "Progressive Web App", range: "4 a 8 semanas" },
			{ service: "apis", label: "API e integrações", range: "4 a 10 semanas" },
			{
				service: "apps-moveis",
				label: "App móvel Android e iOS",
				range: "8 a 16 semanas",
			},
		],
	},
	en: {
		eyebrow: "How we work",
		title: "From first contact to a product in use, with no surprises.",
		text: "Every project goes through the same five phases. You always know where we are, what comes next and what you get at the end of each one.",
		outputLabel: "You get",
		timelinesTitle: "Typical timelines",
		timelinesNote:
			"Indicative ranges for a first release. The real timeline is fixed in the proposal.",
		steps: [
			{
				title: "Conversation",
				duration: "1 to 2 days",
				text: "Tell us the idea, the problem and who it is for. We will tell you honestly whether it makes sense and where to start.",
				output: "A clear answer and the next steps",
			},
			{
				title: "Discovery and proposal",
				duration: "1 to 2 weeks",
				text: "We define the scope, the priorities and the first version to launch. We design the main screens before writing code.",
				output: "A proposal with fixed scope, timeline and price",
			},
			{
				title: "Design and build",
				duration: "4 to 12 weeks",
				text: "We work in short cycles. Every one or two weeks you get a new version to test on your phone and computer.",
				output: "Test versions and a weekly check-in",
			},
			{
				title: "Launch",
				duration: "1 week",
				text: "We publish to the stores and your domain, switch on monitoring and watch the first days of real use closely.",
				output: "A published product, access and documentation",
			},
			{
				title: "Support and growth",
				duration: "Ongoing",
				text: "We fix what comes up, measure usage and plan the next improvements with you.",
				output: "Maintenance, reports and new versions",
			},
		],
		timelines: [
			{
				service: "sites",
				label: "Website or landing page",
				range: "2 to 4 weeks",
			},
			{ service: "pwa", label: "Progressive Web App", range: "4 to 8 weeks" },
			{
				service: "apis",
				label: "API and integrations",
				range: "4 to 10 weeks",
			},
			{
				service: "apps-moveis",
				label: "Android and iOS mobile app",
				range: "8 to 16 weeks",
			},
		],
	},
};
