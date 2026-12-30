import { createFileRoute } from "@tanstack/react-router";
import { getProducts } from "#/data/products";
import { getServices } from "#/data/services";
import { phoneDisplay, site, whatsappLink } from "#/data/site";
import { techCategories, techs } from "#/data/tech";
import { absoluteUrl, productPath } from "#/lib/seo";
import { m } from "#/paraglide/messages";

/**
 * llms.txt (https://llmstxt.org): a plain-text map of the site for language
 * models. Built from the same data as the pages, so it never drifts.
 * Portuguese first (the base locale), with the English pages listed after.
 */
function llmsTxt() {
	const pt = "pt" as const;
	const url = (path: string) => absoluteUrl(path, pt);
	const products = getProducts(pt);
	const services = getServices(pt);
	const statusPt = {
		live: "disponível",
		launching: "em lançamento",
		soon: "em desenvolvimento",
	} as const;

	const lines: string[] = [
		`# ${site.fullName}`,
		"",
		`> ${m.meta_description({}, { locale: pt })}`,
		"",
		`A ORYNTT (${site.tagline}) é uma empresa angolana que cria, desenvolve e opera os seus próprios produtos digitais e presta serviços de desenvolvimento de apps móveis cross-platform, APIs, sites e Progressive Web Apps para empresas e organizações.`,
		"",
		`- Site: ${site.url}`,
		`- Email comercial: ${site.email}`,
		`- Email de suporte: ${site.supportEmail}`,
		`- Telefone e WhatsApp: ${phoneDisplay} (${whatsappLink})`,
		`- Localização: ${site.location}`,
		"- Línguas: português (base, sem prefixo) e inglês (prefixo /en)",
		"",
		"## Páginas principais",
		"",
		`- [Início](${url("/")}): visão geral da ORYNTT, produtos em destaque, serviços e tecnologias.`,
		`- [Produtos](${url("/produtos")}): ${m.meta_products_description({}, { locale: pt })}`,
		`- [Serviços](${url("/servicos")}): ${m.meta_services_description({}, { locale: pt })}`,
		`- [Tecnologias](${url("/tecnologias")}): ${m.meta_tech_description({}, { locale: pt })}`,
		`- [Sobre](${url("/sobre")}): ${m.meta_about_description({}, { locale: pt })}`,
		`- [Porquê a ORYNTT](${url("/porque-oryntt")}): porque escolher a ORYNTT e como trabalhamos.`,
		`- [Contacto](${url("/contacto")}): ${m.meta_contact_description({}, { locale: pt })}`,
		"",
		"## Produtos",
		"",
		...products.map(
			(p) =>
				`- [${p.name}](${url(productPath(p.slug))}): ${p.category}, ${statusPt[p.status]}. ${p.description}${p.href ? ` Site: ${p.href}` : ""}`,
		),
		"",
		"## Serviços",
		"",
		...services.map(
			(s) => `- [${s.name}](${url(`/servicos/${s.slug}`)}): ${s.lead}`,
		),
		"",
		"## Tecnologias",
		"",
		...techCategories.map((c) => {
			const names = techs
				.filter((t) => t.category === c.id)
				.map((t) => t.name)
				.join(", ");
			return `- ${c.label[pt]}: ${names}. ${c.text[pt]}`;
		}),
		"",
		"Usamos agentes de programação (Claude Code e Codex) para escrever, rever e testar código; cada alteração passa por revisão humana antes de chegar a produção.",
		"",
		"## English",
		"",
		`- [Home](${absoluteUrl("/", "en")})`,
		`- [Products](${absoluteUrl("/produtos", "en")})`,
		`- [Services](${absoluteUrl("/servicos", "en")})`,
		`- [Technology](${absoluteUrl("/tecnologias", "en")})`,
		`- [About](${absoluteUrl("/sobre", "en")})`,
		`- [Contact](${absoluteUrl("/contacto", "en")})`,
		"",
		"## Optional",
		"",
		`- [Política de privacidade](${url("/privacidade")}): como tratamos os dados de quem visita o site e nos contacta.`,
		`- [Sitemap](${site.url}/sitemap.xml): every page, in Portuguese and English.`,
		"",
	];

	return lines.join("\n");
}

export const Route = createFileRoute("/llms.txt")({
	server: {
		handlers: {
			GET: () =>
				new Response(llmsTxt(), {
					headers: {
						"Content-Type": "text/plain; charset=utf-8",
						"Cache-Control": "public, max-age=3600",
					},
				}),
		},
	},
});
