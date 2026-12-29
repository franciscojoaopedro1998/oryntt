import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { CtaBand } from "#/components/sections/CtaBand";
import {
	ProductGrid,
	ProductStats,
	shownProducts,
	UpcomingCard,
} from "#/components/sections/ProductsSection";
import { getProducts } from "#/data/products";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
	productListJsonLd,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/produtos/")({
	head: () =>
		pageHead({
			path: "/produtos",
			title: m.meta_products_title(),
			description: m.meta_products_description(),
			jsonLd: [
				{
					"@type": "CollectionPage",
					"@id": `${absoluteUrl("/produtos")}#page`,
					url: absoluteUrl("/produtos"),
					name: m.meta_products_title(),
					description: m.meta_products_description(),
					publisher: { "@id": organizationId },
					mainEntity: productListJsonLd(),
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_products(), "/produtos"],
				]),
			],
		}),
	component: ProductsPage,
});

function ProductsPage() {
	const products = shownProducts(getProducts(getLocale()));

	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[
						{ label: m.nav_home(), to: "/" },
						{ label: m.nav_products() },
					]}
					eyebrow={m.products_eyebrow()}
					title={
						<>
							{m.products_title_1()}{" "}
							<span className="text-accent-gradient">
								{m.products_title_2()}
							</span>
						</>
					}
					lead={m.products_page_lead()}
				>
					<ProductStats />
				</PageHero>

				<div className="mx-auto max-w-6xl space-y-10 px-4 pb-28 md:px-8">
					<ProductGrid products={products} headingLevel="h2" />
					<UpcomingCard />
					<p className="text-center text-sm text-muted">{m.products_foot()}</p>
				</div>

				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
