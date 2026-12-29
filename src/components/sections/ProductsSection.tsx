import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "#/components/brand/BrandMark";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { ProductCard } from "#/components/products/ProductCard";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getProducts, type Product } from "#/data/products";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

/** Products that already have screens to show; the rest wait in the upcoming card. */
export function shownProducts(products: Product[]) {
	return products.filter((p) => p.web || p.mobile);
}

/** Bento grid: two wide cards, then rows of three. */
export function ProductGrid({
	products,
	headingLevel = "h3",
}: {
	products: Product[];
	headingLevel?: "h2" | "h3";
}) {
	return (
		<ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
			{products.map((product, i) => (
				<li
					key={product.slug}
					className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2")}
				>
					<Reveal className="h-full" delay={(i % 3) * 80}>
						<ProductCard
							product={product}
							wide={i < 2}
							headingLevel={headingLevel}
						/>
					</Reveal>
				</li>
			))}
		</ul>
	);
}

/** Counts shown beside a products title. */
export function ProductStats() {
	const products = getProducts(getLocale());
	const live = products.filter((p) => p.status === "live").length;
	return (
		<dl className="flex shrink-0 gap-8 text-sm text-muted">
			<div className="flex flex-col-reverse">
				<dt>{m.products_stat_total()}</dt>
				<dd className="text-4xl font-semibold tracking-tight text-ink">
					{products.length}
				</dd>
			</div>
			<div className="flex flex-col-reverse">
				<dt>{m.products_stat_live()}</dt>
				<dd className="text-4xl font-semibold tracking-tight text-ink">
					{live}
				</dd>
			</div>
		</dl>
	);
}

/** What is still being built, and an open door for the next one. */
export function UpcomingCard() {
	const next = getProducts(getLocale()).filter((p) => !p.web && !p.mobile);
	return (
		<Reveal>
			<div className="relative flex flex-col gap-8 overflow-hidden rounded-[28px] border border-dashed border-line-strong p-8 md:flex-row md:items-center md:justify-between md:p-10">
				<div className="relative space-y-3">
					<p className="inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
						<span className="size-1.5 animate-pulse rounded-full bg-green" />
						{m.upcoming_badge()}
					</p>
					<h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
						{m.upcoming_title()}
					</h2>
					<p className="max-w-xl text-muted">{m.upcoming_description()}</p>
					{next.length > 0 && (
						<ul className="flex flex-wrap gap-2 pt-2">
							{next.map((p) => (
								<li key={p.slug}>
									<Link
										to="/produtos/$slug"
										params={{ slug: p.slug }}
										className="inline-block rounded-full border border-line px-3 py-1 text-sm transition hover:border-line-strong"
									>
										<span className="font-semibold">{p.name}</span>
										<span className="text-muted"> · {p.category}</span>
									</Link>
								</li>
							))}
						</ul>
					)}
				</div>
				<GlassButton asChild size="lg" icon={<ArrowRight aria-hidden />}>
					<Link to="/contacto">{m.upcoming_cta()}</Link>
				</GlassButton>
				<BrandMark className="pointer-events-none absolute -bottom-16 -right-10 size-56 text-line-strong opacity-50" />
			</div>
		</Reveal>
	);
}

/** Home: a selection of products and the way to all of them. */
export function FeaturedProducts() {
	const products = shownProducts(getProducts(getLocale())).slice(0, 5);

	return (
		<section
			aria-labelledby="produtos-title"
			className="mx-auto max-w-6xl space-y-14 px-4 py-28 md:px-8 md:py-36"
		>
			<Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
				<SectionTitle
					id="produtos-title"
					eyebrow={m.products_eyebrow()}
					title={
						<>
							{m.products_title_1()}{" "}
							<span className="text-accent-gradient">
								{m.products_title_2()}
							</span>
						</>
					}
					text={m.products_description()}
				/>
				<ProductStats />
			</Reveal>

			<ProductGrid products={products} />

			<div className="flex justify-center">
				<GlassButton
					asChild
					material="tinted"
					size="lg"
					icon={<ArrowRight aria-hidden />}
					className="bg-cyan text-on-accent"
				>
					<Link to="/produtos">{m.home_products_all()}</Link>
				</GlassButton>
			</div>
		</section>
	);
}
