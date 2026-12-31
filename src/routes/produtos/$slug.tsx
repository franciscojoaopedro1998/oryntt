import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { Breadcrumbs } from "#/components/layout/PageHero";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { GlassCard } from "#/components/liquid-glass/glass-card";
import {
	Phone,
	ProductCard,
	StatusBadge,
	statusLabel,
} from "#/components/products/ProductCard";
import { CtaBand } from "#/components/sections/CtaBand";
import { Eyebrow } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getProduct, getProducts } from "#/data/products";
import { site } from "#/data/site";
import {
	breadcrumbJsonLd,
	pageHead,
	productJsonLd,
	productPath,
} from "#/lib/seo";
import { webShot } from "#/lib/shots";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/produtos/$slug")({
	loader: ({ params }) => {
		// Unknown slugs get the site's 404, with the right status code.
		if (!getProduct(getLocale(), params.slug)) throw notFound();
	},
	head: ({ params }) => {
		const product = getProduct(getLocale(), params.slug);
		if (!product) return {};
		const shot = product.web ?? product.mobile;
		return pageHead({
			path: productPath(product.slug),
			title: m.meta_product_title({
				name: product.name,
				category: product.category,
			}),
			description: product.description,
			image: shot
				? {
						url: `${site.url}${shot}`,
						width: product.web ? "1280" : "420",
						height: product.web ? "800" : "840",
						alt: `${product.name}: ${product.tag}`,
					}
				: undefined,
			jsonLd: [
				productJsonLd(product),
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_products(), "/produtos"],
					[product.name, productPath(product.slug)],
				]),
			],
		});
	},
	component: ProductPage,
});

function ProductPage() {
	const { slug } = Route.useParams();
	const locale = getLocale();
	const product = getProduct(locale, slug);
	if (!product) return null;

	// The next three products after this one, wrapping around the list.
	const withScreens = getProducts(locale).filter((p) => p.web || p.mobile);
	const at = withScreens.findIndex((p) => p.slug === slug);
	const others = [1, 2, 3]
		.map((k) => withScreens[(at + k + withScreens.length) % withScreens.length])
		.filter((p) => p.slug !== slug);

	const facts = [
		{ label: m.product_facts_status(), value: statusLabel[product.status]() },
		{ label: m.product_facts_category(), value: product.category },
		{
			label: m.product_facts_platforms(),
			value: product.platforms.join(" · "),
		},
		{
			label: m.product_facts_site(),
			value: product.href ? product.domain : m.product_no_site(),
		},
	];

	return (
		<>
			<Header />
			<main style={{ "--accent": product.accent } as CSSProperties}>
				{/* Header of the page, lit in the product's own colour. */}
				<section className="relative overflow-hidden pb-16 pt-14 md:pt-20">
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 -z-10"
					>
						<div className="bg-grid absolute inset-0" />
						<div className="absolute left-1/2 top-[-25%] h-[640px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_28%,transparent),transparent)]" />
					</div>

					<Reveal className="mx-auto max-w-6xl space-y-10 px-4 md:px-8">
						<Breadcrumbs
							trail={[
								{ label: m.nav_home(), to: "/" },
								{ label: m.nav_products(), to: "/produtos" },
								{ label: product.name },
							]}
						/>

						<div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
							<div className="space-y-6">
								<div className="flex flex-wrap items-center gap-3">
									<Eyebrow>{product.category}</Eyebrow>
									<StatusBadge status={product.status} />
								</div>
								<h1 className="text-balance text-[clamp(3rem,7vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
									{product.name}
								</h1>
								<p className="text-2xl font-semibold tracking-tight text-[color-mix(in_srgb,var(--accent)_75%,var(--or-ink))]">
									{product.tag}
								</p>
								<p className="max-w-xl text-pretty text-xl leading-relaxed text-muted">
									{product.description}
								</p>
							</div>

							<div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
								{product.href && (
									<GlassButton
										asChild
										material="tinted"
										size="lg"
										icon={<ArrowUpRight aria-hidden />}
										className="bg-cyan text-on-accent"
									>
										<a href={product.href} target="_blank" rel="noreferrer">
											{m.product_cta_explore()}
										</a>
									</GlassButton>
								)}
								<GlassButton
									asChild
									size="lg"
									icon={<ArrowLeft aria-hidden />}
									iconPosition="start"
								>
									<Link to="/produtos">{m.product_back()}</Link>
								</GlassButton>
							</div>
						</div>
					</Reveal>
				</section>

				{/* The product's own screens. */}
				{(product.web || product.mobile) && (
					<section aria-label={product.name}>
						<Reveal className="relative mx-auto max-w-6xl px-4 md:px-8">
							{product.web ? (
								<div className="relative pb-10 md:pr-[12%]">
									<GlassCard tint={0.3} className="rounded-[26px] p-2 md:p-2.5">
										<div
											className="flex items-center gap-1.5 px-3 pb-2 pt-1"
											aria-hidden
										>
											<span className="size-2.5 rounded-full bg-[#ff5f57]" />
											<span className="size-2.5 rounded-full bg-[#febc2e]" />
											<span className="size-2.5 rounded-full bg-[#28c840]" />
											<span className="mx-auto rounded-full bg-ink/5 px-6 py-0.5 text-[11px] text-muted">
												{product.domain}
											</span>
										</div>
										<img
											{...webShot(product.web)}
											sizes="(min-width: 1152px) 1100px, 100vw"
											fetchPriority="high"
											alt={`${product.name}: ${product.tag}`}
											width={1280}
											height={800}
											className="block aspect-[16/10] w-full rounded-[18px] object-cover object-top"
										/>
									</GlassCard>
									{product.mobile && (
										<Phone
											src={product.mobile}
											alt={`${product.name}: ${product.category}`}
											className="absolute -bottom-2 right-0 hidden w-[22%] rotate-[3deg] md:block"
										/>
									)}
								</div>
							) : (
								product.mobile && (
									<div className="flex justify-center rounded-[32px] border border-line bg-[radial-gradient(100%_100%_at_50%_0%,color-mix(in_srgb,var(--accent)_25%,transparent),transparent_70%)] py-16">
										<Phone
											src={product.mobile}
											alt={`${product.name}: ${product.tag}`}
											className="w-64"
										/>
									</div>
								)
							)}
						</Reveal>
					</section>
				)}

				{/* The story, the essentials and the facts. */}
				<section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[1.4fr_1fr]">
					<Reveal className="space-y-10">
						<p className="text-pretty text-2xl font-medium leading-relaxed tracking-tight md:text-3xl">
							{product.story}
						</p>
						<div className="space-y-5">
							<h2 className="text-xl font-semibold tracking-tight">
								{m.product_highlights_title()}
							</h2>
							<ul className="grid gap-3 sm:grid-cols-2">
								{product.highlights.map((h) => (
									<li
										key={h}
										className="flex gap-3 rounded-2xl border border-line bg-surface p-4 leading-snug"
									>
										<span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_25%,transparent)] text-[color-mix(in_srgb,var(--accent)_80%,var(--or-ink))]">
											<Check size={12} strokeWidth={3} aria-hidden />
										</span>
										{h}
									</li>
								))}
							</ul>
						</div>
					</Reveal>

					<Reveal delay={120}>
						<dl className="divide-y divide-line rounded-[28px] border border-line bg-surface px-7">
							{facts.map((f) => (
								<div key={f.label} className="flex justify-between gap-6 py-5">
									<dt className="text-muted">{f.label}</dt>
									<dd className="text-right font-semibold">
										{f.label === m.product_facts_site() && product.href ? (
											<a
												href={product.href}
												target="_blank"
												rel="noreferrer"
												className="inline-flex items-center gap-1 hover:text-accent-soft"
											>
												{f.value}
												<ArrowUpRight size={14} aria-hidden />
											</a>
										) : (
											f.value
										)}
									</dd>
								</div>
							))}
							{product.apps?.map((app) => (
								<div key={app.href} className="flex justify-between gap-6 py-5">
									<dt className="text-muted">{app.name}</dt>
									<dd className="text-right font-semibold">
										<a
											href={app.href}
											target="_blank"
											rel="noreferrer"
											className="inline-flex items-center gap-1 hover:text-accent-soft"
										>
											{app.store}
											<ArrowUpRight size={14} aria-hidden />
										</a>
									</dd>
								</div>
							))}
						</dl>
					</Reveal>
				</section>

				{/* Keep exploring. */}
				<section
					aria-labelledby="more-products"
					className="mx-auto max-w-6xl space-y-10 px-4 pb-28 md:px-8"
				>
					<Reveal>
						<h2
							id="more-products"
							className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl"
						>
							{m.product_more_title()}
						</h2>
					</Reveal>
					<ul className="grid gap-5 md:grid-cols-3">
						{others.map((p, i) => (
							<li key={p.slug}>
								<Reveal className="h-full" delay={i * 80}>
									<ProductCard product={p} />
								</Reveal>
							</li>
						))}
					</ul>
				</section>

				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
