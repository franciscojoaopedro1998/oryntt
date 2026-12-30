import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { AboutTeaser } from "#/components/sections/AboutSection";
import { CtaBand } from "#/components/sections/CtaBand";
import { HeroSection } from "#/components/sections/HeroSection";
import { ManifestoSection } from "#/components/sections/ManifestoSection";
import { MarqueeSection } from "#/components/sections/MarqueeSection";
import { FeaturedProducts } from "#/components/sections/ProductsSection";
import { ProofSection } from "#/components/sections/ProofSection";
import {
	ServicesSection,
	TechStrip,
} from "#/components/sections/ServicesSection";
import { organizationJsonLd, pageHead, productListJsonLd } from "#/lib/seo";
import { m } from "#/paraglide/messages";

export const Route = createFileRoute("/")({
	head: () =>
		pageHead({
			path: "/",
			title: m.meta_title(),
			description: m.meta_description(),
			jsonLd: [...organizationJsonLd(), productListJsonLd()],
		}),
	component: HomePage,
});

function HomePage() {
	return (
		<>
			<Header />
			<main>
				<HeroSection />
				<MarqueeSection />
				<FeaturedProducts />
				<ServicesSection />
				<ProofSection />
				<TechStrip />
				<AboutTeaser />
				<ManifestoSection />
				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
