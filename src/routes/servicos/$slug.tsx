import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { Breadcrumbs } from "#/components/layout/PageHero";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { ProductCard } from "#/components/products/ProductCard";
import { CtaBand } from "#/components/sections/CtaBand";
import { ServiceIcon } from "#/components/services/ServiceExplorer";
import { TechLogo } from "#/components/tech/TechLogo";
import { Eyebrow, SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getProducts } from "#/data/products";
import { getService, getServices } from "#/data/services";
import { techById } from "#/data/tech";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/servicos/$slug")({
	loader: ({ params }) => {
		if (!getService(getLocale(), params.slug)) throw notFound();
	},
	head: ({ params }) => {
		const service = getService(getLocale(), params.slug);
		if (!service) return {};
		const path = `/servicos/${service.slug}`;
		return pageHead({
			path,
			title: m.meta_service_title({ name: service.name }),
			description: service.lead,
			jsonLd: [
				{
					"@type": "Service",
					"@id": `${absoluteUrl(path)}#service`,
					name: service.name,
					description: service.lead,
					serviceType: service.name,
					url: absoluteUrl(path),
					provider: { "@id": organizationId },
					areaServed: { "@type": "Country", name: "Angola" },
					hasOfferCatalog: {
						"@type": "OfferCatalog",
						name: m.services_deliver_title(),
						itemListElement: service.deliverables.map((d) => ({
							"@type": "Offer",
							itemOffered: {
								"@type": "Service",
								name: d.title,
								description: d.text,
							},
						})),
					},
				},
				{
					"@type": "FAQPage",
					mainEntity: service.faq.map((f) => ({
						"@type": "Question",
						name: f.q,
						acceptedAnswer: { "@type": "Answer", text: f.a },
					})),
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_services(), "/servicos"],
					[service.name, path],
				]),
			],
		});
	},
	component: ServicePage,
});

function ServicePage() {
	const { slug } = Route.useParams();
	const locale = getLocale();
	const service = getService(locale, slug);
	if (!service) return null;

	const products = getProducts(locale);
	const examples = service.examples
		.map((s) => products.find((p) => p.slug === s))
		.filter((p) => p !== undefined);
	const others = getServices(locale).filter((s) => s.slug !== slug);

	return (
		<>
			<Header />
			<main style={{ "--accent": service.accent } as CSSProperties}>
				<section className="relative overflow-hidden pb-20 pt-14 md:pt-20">
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 -z-10"
					>
						<div className="bg-grid absolute inset-0" />
						<div className="absolute left-1/2 top-[-30%] h-[640px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_24%,transparent),transparent)]" />
					</div>
					<Reveal className="mx-auto max-w-6xl space-y-10 px-4 md:px-8">
						<Breadcrumbs
							trail={[
								{ label: m.nav_home(), to: "/" },
								{ label: m.nav_services(), to: "/servicos" },
								{ label: service.name },
							]}
						/>
						<div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
							<div className="space-y-6">
								<div className="flex items-center gap-4">
									<span className="grid size-14 place-items-center rounded-2xl bg-[var(--accent)] text-on-accent shadow-[0_20px_40px_-15px_var(--accent)]">
										<ServiceIcon icon={service.icon} className="size-7" />
									</span>
									<Eyebrow>{m.services_eyebrow()}</Eyebrow>
								</div>
								<h1 className="text-balance text-[clamp(2.6rem,6.4vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
									{service.name}
								</h1>
								<p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted">
									{service.lead}
								</p>
							</div>
							<div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
								<GlassButton
									asChild
									material="tinted"
									size="lg"
									icon={<ArrowRight aria-hidden />}
									className="bg-cyan text-on-accent"
								>
									<Link to="/contacto">{m.services_cta()}</Link>
								</GlassButton>
								<GlassButton
									asChild
									size="lg"
									icon={<ArrowLeft aria-hidden />}
									iconPosition="start"
								>
									<Link to="/servicos">{m.services_all()}</Link>
								</GlassButton>
							</div>
						</div>
					</Reveal>
				</section>

				<section
					aria-labelledby="deliver-title"
					className="mx-auto max-w-6xl space-y-12 px-4 pb-24 md:px-8"
				>
					<Reveal>
						<SectionTitle
							id="deliver-title"
							eyebrow={service.name}
							title={m.services_deliver_title()}
						/>
					</Reveal>
					<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{service.deliverables.map((d, i) => (
							<li key={d.title}>
								<Reveal
									delay={(i % 3) * 80}
									className="group h-full space-y-3 rounded-[28px] border border-line bg-surface p-7 transition hover:border-line-strong hover:bg-[radial-gradient(100%_100%_at_0%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]"
								>
									<span className="grid size-8 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] text-[color-mix(in_srgb,var(--accent)_80%,var(--or-ink))]">
										<Check size={15} strokeWidth={3} aria-hidden />
									</span>
									<h3 className="pt-2 text-xl font-semibold tracking-tight">
										{d.title}
									</h3>
									<p className="leading-relaxed text-muted">{d.text}</p>
								</Reveal>
							</li>
						))}
					</ul>
				</section>

				<section
					aria-labelledby="stack-title"
					className="border-y border-line bg-surface/50"
				>
					<div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 md:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
						<Reveal className="space-y-6">
							<SectionTitle
								id="stack-title"
								eyebrow={m.nav_tech()}
								title={m.services_stack_title()}
							/>
							<Link
								to="/tecnologias"
								className="group inline-flex items-center gap-2 font-semibold"
							>
								{m.home_tech_link()}
								<ArrowRight
									size={18}
									className="transition group-hover:translate-x-1"
								/>
							</Link>
						</Reveal>
						<ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
							{service.stack.map((id, i) => {
								const tech = techById(id);
								if (!tech) return null;
								return (
									<li
										key={id}
										className="tech-tile"
										style={{ animationDelay: `${i * 50}ms` }}
									>
										<div className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-bg p-4 transition hover:-translate-y-0.5 hover:border-line-strong">
											<TechLogo
												tech={tech}
												className="size-7 text-[12px] transition group-hover:scale-110"
											/>
											<span className="min-w-0">
												<span className="block font-semibold">{tech.name}</span>
												<span className="block truncate text-xs text-muted">
													{tech.use[locale]}
												</span>
											</span>
										</div>
									</li>
								);
							})}
						</ul>
					</div>
				</section>

				{examples.length > 0 && (
					<section
						aria-labelledby="examples-title"
						className="mx-auto max-w-6xl space-y-12 px-4 py-24 md:px-8"
					>
						<Reveal>
							<SectionTitle
								id="examples-title"
								eyebrow={m.services_examples_title()}
								title={m.services_examples_text()}
							/>
						</Reveal>
						<ul className="grid gap-5 md:grid-cols-3">
							{examples.map((p, i) => (
								<li key={p.slug}>
									<Reveal className="h-full" delay={i * 80}>
										<ProductCard product={p} />
									</Reveal>
								</li>
							))}
						</ul>
					</section>
				)}

				<section
					aria-labelledby="faq-title"
					className="mx-auto grid max-w-6xl gap-10 px-4 pb-24 md:px-8 lg:grid-cols-[1fr_1.6fr]"
				>
					<Reveal>
						<SectionTitle
							id="faq-title"
							eyebrow={service.name}
							title={m.services_faq_title()}
						/>
					</Reveal>
					<Reveal
						delay={100}
						className="divide-y divide-line border-y border-line"
					>
						{service.faq.map((f, i) => (
							<details key={f.q} className="group py-2" open={i === 0}>
								<summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
									{f.q}
									<span className="grid size-8 shrink-0 place-items-center rounded-full border border-line transition group-open:rotate-45 group-open:border-transparent group-open:bg-ink group-open:text-bg">
										<Plus size={16} aria-hidden />
									</span>
								</summary>
								<p className="max-w-2xl pb-4 leading-relaxed text-muted">
									{f.a}
								</p>
							</details>
						))}
					</Reveal>
				</section>

				<section
					aria-labelledby="other-services"
					className="mx-auto max-w-6xl space-y-8 px-4 pb-24 md:px-8"
				>
					<h2
						id="other-services"
						className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl"
					>
						{m.services_more_title()}
					</h2>
					<ul className="grid gap-4 md:grid-cols-3">
						{others.map((s) => (
							<li key={s.slug}>
								<Link
									to="/servicos/$slug"
									params={{ slug: s.slug }}
									style={{ "--accent": s.accent } as CSSProperties}
									className="group flex h-full items-start gap-4 rounded-3xl border border-line p-5 transition hover:border-line-strong hover:bg-surface"
								>
									<span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface-raised text-muted transition group-hover:bg-[var(--accent)] group-hover:text-on-accent">
										<ServiceIcon icon={s.icon} className="size-5" />
									</span>
									<span className="space-y-1">
										<span className="block font-semibold">{s.name}</span>
										<span className="block text-sm text-muted">{s.short}</span>
									</span>
								</Link>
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
