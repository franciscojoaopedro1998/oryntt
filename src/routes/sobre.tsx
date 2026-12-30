import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { AboutStory } from "#/components/sections/AboutSection";
import { CtaBand } from "#/components/sections/CtaBand";
import { ManifestoSection } from "#/components/sections/ManifestoSection";
import { PrinciplesSection } from "#/components/sections/PrinciplesSection";
import { TeamSection } from "#/components/sections/TeamSection";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	organizationJsonLd,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";

export const Route = createFileRoute("/sobre")({
	head: () =>
		pageHead({
			path: "/sobre",
			title: m.meta_about_title(),
			description: m.meta_about_description(),
			jsonLd: [
				{
					"@type": "AboutPage",
					"@id": `${absoluteUrl("/sobre")}#page`,
					url: absoluteUrl("/sobre"),
					name: m.meta_about_title(),
					description: m.meta_about_description(),
					about: { "@id": organizationId },
				},
				...organizationJsonLd(),
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_about(), "/sobre"],
				]),
			],
		}),
	component: AboutPage,
});

function AboutPage() {
	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[{ label: m.nav_home(), to: "/" }, { label: m.nav_about() }]}
					eyebrow={m.about_eyebrow()}
					title={
						<>
							{m.about_title_1()}{" "}
							<span className="text-accent-gradient">{m.about_title_2()}</span>
						</>
					}
					lead={m.about_lead()}
				/>
				<AboutStory />
				<TeamSection />
				<PrinciplesSection />
				<ManifestoSection />
				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
