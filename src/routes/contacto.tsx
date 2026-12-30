import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { ContactSection } from "#/components/sections/ContactSection";
import { ProcessSection } from "#/components/sections/ProcessSection";
import { site, whatsappNumber } from "#/data/site";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";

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
						contactPoint: [
							{
								"@type": "ContactPoint",
								contactType: "sales",
								email: site.email,
								telephone: `+${whatsappNumber}`,
								areaServed: "AO",
								availableLanguage: ["Portuguese", "English"],
							},
							{
								"@type": "ContactPoint",
								contactType: "customer support",
								email: site.supportEmail,
								areaServed: "AO",
								availableLanguage: ["Portuguese", "English"],
							},
						],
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
				<ProcessSection id="contact-process" />
			</main>
			<Footer />
		</>
	);
}
