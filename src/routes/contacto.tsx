import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { ContactSection } from "#/components/sections/ContactSection";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { site, whatsappNumber } from "#/data/site";
import { whyContent } from "#/data/why";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/contacto")({
	head: () =>
		pageHead({
			path: "/contacto",
			title: m.meta_contact_title(),
			description: m.meta_contact_description(),
			jsonLd: [
				{
					"@type": "ContactPage",
					"@id": `${absoluteUrl("/contacto")}#page`,
					url: absoluteUrl("/contacto"),
					name: m.meta_contact_title(),
					description: m.meta_contact_description(),
					about: { "@id": organizationId },
					mainEntity: {
						"@type": "Organization",
						"@id": organizationId,
						name: site.fullName,
						email: site.email,
						telephone: `+${whatsappNumber}`,
						contactPoint: {
							"@type": "ContactPoint",
							contactType: "customer support",
							email: site.email,
							telephone: `+${whatsappNumber}`,
							areaServed: "AO",
							availableLanguage: ["Portuguese", "English"],
						},
					},
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_contact(), "/contacto"],
				]),
			],
		}),
	component: ContactPage,
});

function ContactPage() {
	const { steps } = whyContent[getLocale()];

	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[{ label: m.nav_home(), to: "/" }, { label: m.nav_contact() }]}
					eyebrow={m.contact_page_eyebrow()}
					title={
						<>
							{m.contact_title_1()}{" "}
							<span className="text-accent-gradient">
								{m.contact_title_2()}
							</span>
						</>
					}
					lead={m.contact_p()}
				/>

				<ContactSection titled={false} />

				{/* What to expect after the first message. */}
				<section
					aria-labelledby="contact-process"
					className="mx-auto max-w-6xl space-y-12 px-4 pb-28 md:px-8"
				>
					<Reveal>
						<SectionTitle
							id="contact-process"
							eyebrow={m.contact_page_eyebrow()}
							title={m.contact_process_title()}
						/>
					</Reveal>
					<ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
						{steps.map((step, i) => (
							<li key={step.title}>
								<Reveal
									delay={i * 80}
									className="h-full space-y-3 rounded-[28px] border border-line p-7"
								>
									<span className="text-blade block text-5xl font-semibold tracking-tight">
										{String(i + 1).padStart(2, "0")}
									</span>
									<h3 className="pt-2 text-xl font-semibold tracking-tight">
										{step.title}
									</h3>
									<p className="leading-relaxed text-muted">{step.text}</p>
								</Reveal>
							</li>
						))}
					</ol>
				</section>
			</main>
			<Footer />
		</>
	);
}
