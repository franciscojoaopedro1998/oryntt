import type { Locale } from "#/paraglide/runtime";

export interface PrivacySection {
	/** Anchor id, stable across locales. */
	id: string;
	title: string;
	/** Paragraphs; a paragraph that is an array is rendered as a list. */
	body: (string | string[])[];
}

export interface PrivacyContent {
	title: string;
	description: string;
	eyebrow: string;
	lead: string;
	updatedLabel: string;
	contentsLabel: string;
	sections: PrivacySection[];
}

/** Date of the last change, ISO. Shown on the page and used in the JSON-LD. */
export const privacyUpdated = "2026-12-30";

export const privacyContent: Record<Locale, PrivacyContent> = {
	pt: {
		title: "Política de privacidade",
		description:
			"Como a ORYNTT trata os dados pessoais de quem visita o site e nos contacta, ao abrigo da Lei n.º 22/11 de Protecção de Dados Pessoais de Angola.",
		eyebrow: "Privacidade",
		lead: "Recolhemos o mínimo necessário para responder a quem nos contacta e perceber como o site é usado. Esta página explica o quê, para quê e como pode exercer os seus direitos.",
		updatedLabel: "Última actualização",
		contentsLabel: "Nesta página",
		sections: [
			{
				id: "responsavel",
				title: "Quem é responsável pelos dados",
				body: [
					"A ORYNTT, com actividade em Angola, é a responsável pelo tratamento dos dados pessoais recolhidos através deste site. Para qualquer questão sobre privacidade, escreva para suporte@oryntt.xyz.",
					"Esta política segue a Lei n.º 22/11, de 17 de Junho, Lei da Protecção de Dados Pessoais da República de Angola.",
				],
			},
			{
				id: "dados",
				title: "Que dados recolhemos",
				body: [
					[
						"Quando nos contacta: o nome, o email, o telefone e a mensagem que decidir enviar-nos. O formulário do site abre o seu programa de email; os dados só chegam até nós quando envia a mensagem. O mesmo acontece se usar o WhatsApp ou o telefone.",
						"Estatísticas de visita: contamos visitas de forma agregada (página vista, país, tipo de dispositivo e de onde veio a visita) com uma ferramenta que não usa cookies, não guarda o endereço IP e não cria perfis individuais.",
						"Registos técnicos: o servidor que aloja o site regista os pedidos (endereço IP, data e página pedida) por razões de segurança e de funcionamento. Estes registos são apagados ao fim de pouco tempo.",
						"Preferências no seu aparelho: a escolha entre tema claro e escuro fica guardada no armazenamento local do seu browser e nunca nos é enviada.",
					],
					"Não pedimos dados sensíveis e não usamos cookies de publicidade.",
				],
			},
			{
				id: "finalidades",
				title: "Para que usamos os dados",
				body: [
					[
						"Responder ao seu contacto e preparar propostas.",
						"Prestar os serviços que nos contratar e manter a relação com o cliente.",
						"Perceber que páginas são úteis e melhorar o site.",
						"Proteger o site contra abusos e falhas.",
					],
					"Tratamos os dados com base no seu consentimento, quando nos contacta, na execução de um contrato ou de diligências pré-contratuais a seu pedido, e no nosso interesse legítimo em manter o site seguro.",
				],
			},
			{
				id: "partilha",
				title: "Com quem partilhamos",
				body: [
					"Não vendemos nem alugamos dados pessoais. Partilhamos apenas o necessário com prestadores que nos ajudam a funcionar: o alojamento do site, o serviço de email, a ferramenta de estatísticas e, se escolher esse canal, o WhatsApp.",
					"Alguns destes prestadores podem tratar dados fora de Angola. Nesses casos, escolhemos serviços com garantias adequadas de protecção, como exige a lei.",
				],
			},
			{
				id: "conservacao",
				title: "Durante quanto tempo guardamos",
				body: [
					"As mensagens de contacto são guardadas até 24 meses depois da última troca de mensagens, a não ser que se tornem parte de um contrato. Os dados ligados a contratos e faturação são guardados pelo prazo que a lei exigir. As estatísticas de visita são agregadas e não identificam ninguém.",
				],
			},
			{
				id: "direitos",
				title: "Os seus direitos",
				body: [
					"Pode, a qualquer momento e sem custos:",
					[
						"saber que dados seus tratamos e pedir uma cópia;",
						"pedir a correcção ou actualização dos dados;",
						"pedir que os apaguemos, quando não houver obrigação legal de os guardar;",
						"opor-se ao tratamento ou retirar o consentimento que deu.",
					],
					"Para exercer estes direitos, escreva para suporte@oryntt.xyz. Respondemos no prazo máximo de 30 dias. Se entender que os seus direitos não foram respeitados, pode apresentar queixa à Agência de Protecção de Dados (APD).",
				],
			},
			{
				id: "seguranca",
				title: "Segurança",
				body: [
					"O site é servido apenas por HTTPS, e o acesso aos dados de contacto é limitado às pessoas da equipa que precisam deles para lhe responder.",
				],
			},
			{
				id: "alteracoes",
				title: "Alterações a esta política",
				body: [
					"Se mudarmos a forma como tratamos os dados, actualizamos esta página e a data no topo. Quando a mudança for importante, avisamos de forma clara no site.",
				],
			},
		],
	},
	en: {
		title: "Privacy policy",
		description:
			"How ORYNTT handles the personal data of people who visit the site and contact us, under Angola's Personal Data Protection Law (Law 22/11).",
		eyebrow: "Privacy",
		lead: "We collect the minimum we need to answer people who contact us and to understand how the site is used. This page explains what, why and how you can exercise your rights.",
		updatedLabel: "Last updated",
		contentsLabel: "On this page",
		sections: [
			{
				id: "responsavel",
				title: "Who is responsible for the data",
				body: [
					"ORYNTT, operating in Angola, is the controller of the personal data collected through this site. For any privacy question, write to suporte@oryntt.xyz.",
					"This policy follows Law 22/11 of 17 June, the Personal Data Protection Law of the Republic of Angola.",
				],
			},
			{
				id: "dados",
				title: "What data we collect",
				body: [
					[
						"When you contact us: the name, email, phone number and message you choose to send. The site's form opens your email app; the data only reaches us when you send the message. The same applies if you use WhatsApp or the phone.",
						"Visit statistics: we count visits in aggregate (page viewed, country, device type and where the visit came from) with a tool that uses no cookies, does not store IP addresses and builds no individual profiles.",
						"Technical logs: the server that hosts the site logs requests (IP address, date and page requested) for security and operation. These logs are deleted after a short time.",
						"Preferences on your device: your choice of light or dark theme is kept in your browser's local storage and is never sent to us.",
					],
					"We do not ask for sensitive data and we do not use advertising cookies.",
				],
			},
			{
				id: "finalidades",
				title: "What we use the data for",
				body: [
					[
						"Answering your message and preparing proposals.",
						"Delivering the services you hire us for and keeping in touch as a client.",
						"Understanding which pages are useful and improving the site.",
						"Protecting the site against abuse and failures.",
					],
					"We process data on the basis of your consent when you contact us, the performance of a contract or of steps taken at your request before one, and our legitimate interest in keeping the site secure.",
				],
			},
			{
				id: "partilha",
				title: "Who we share it with",
				body: [
					"We do not sell or rent personal data. We only share what is needed with providers that help us operate: site hosting, the email service, the statistics tool and, if you choose that channel, WhatsApp.",
					"Some of these providers may process data outside Angola. In those cases we choose services with adequate protection safeguards, as the law requires.",
				],
			},
			{
				id: "conservacao",
				title: "How long we keep it",
				body: [
					"Contact messages are kept for up to 24 months after the last exchange, unless they become part of a contract. Data linked to contracts and invoicing is kept for as long as the law requires. Visit statistics are aggregated and identify no one.",
				],
			},
			{
				id: "direitos",
				title: "Your rights",
				body: [
					"At any time and at no cost, you can:",
					[
						"find out what data of yours we process and ask for a copy;",
						"ask us to correct or update it;",
						"ask us to delete it, when there is no legal duty to keep it;",
						"object to the processing or withdraw the consent you gave.",
					],
					"To exercise these rights, write to suporte@oryntt.xyz. We reply within 30 days at most. If you believe your rights were not respected, you can complain to Angola's Data Protection Agency (APD).",
				],
			},
			{
				id: "seguranca",
				title: "Security",
				body: [
					"The site is served over HTTPS only, and access to contact data is limited to the team members who need it to reply to you.",
				],
			},
			{
				id: "alteracoes",
				title: "Changes to this policy",
				body: [
					"If we change how we handle data, we update this page and the date at the top. When the change is significant, we say so clearly on the site.",
				],
			},
		],
	},
};
