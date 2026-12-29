import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { AboutSection } from "#/components/sections/AboutSection";
import { ContactSection } from "#/components/sections/ContactSection";
import { HeroSection } from "#/components/sections/HeroSection";
import { ManifestoSection } from "#/components/sections/ManifestoSection";
import { MarqueeSection } from "#/components/sections/MarqueeSection";
import { PrinciplesSection } from "#/components/sections/PrinciplesSection";
import { ProductsSection } from "#/components/sections/ProductsSection";
import { homeJsonLd, pageHead } from "#/lib/seo";
import { m } from "#/paraglide/messages";

export const Route = createFileRoute("/")({
	head: () => ({
		...pageHead({
			path: "/",
			title: m.meta_title(),
			description: m.meta_description(),
		}),
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(homeJsonLd()),
			},
		],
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
				<ProductsSection />
				<AboutSection />
				<PrinciplesSection />
				<ManifestoSection />
				<ContactSection />
			</main>
			<Footer />
		</>
	);
}
