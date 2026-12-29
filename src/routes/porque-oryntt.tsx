import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { CtaBand } from "#/components/sections/CtaBand";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getProducts } from "#/data/products";
import { whyContent } from "#/data/why";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/porque-oryntt")({
	head: () => {
		const { meta } = whyContent[getLocale()];
		return pageHead({
			path: "/porque-oryntt",
			title: meta.title,
			description: meta.description,
			jsonLd: [
				{
					"@type": "WebPage",
					"@id": `${absoluteUrl("/porque-oryntt")}#page`,
					url: absoluteUrl("/porque-oryntt"),
					name: meta.title,
					description: meta.description,
					about: { "@id": organizationId },
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.footer_why_link(), "/porque-oryntt"],
				]),
			],
		});
	},
	component: WhyPage,
});

function WhyPage() {
	const locale = getLocale();
	const content = whyContent[locale];
	const products = getProducts(locale);

	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[
						{ label: m.nav_home(), to: "/" },
						{ label: m.footer_why_link() },
					]}
					eyebrow={content.eyebrow}
					title={content.title}
					lead={content.lead}
				/>

				<section
					aria-labelledby="why-reasons"
					className="mx-auto max-w-6xl space-y-12 px-4 py-20 md:px-8 md:py-28"
				>
					<Reveal>
						<SectionTitle
							id="why-reasons"
							eyebrow={content.eyebrow}
							title={content.reasonsTitle}
						/>
					</Reveal>
					<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
						{content.reasons.map((reason, i) => (
							<Reveal
								key={reason.title}
								delay={(i % 3) * 80}
								className="h-full"
							>
								<article className="h-full space-y-3 rounded-[28px] border border-line bg-surface p-8 transition hover:border-line-strong">
									<span
										className="bg-blade block h-[3px] w-8 rounded-full"
										aria-hidden
									/>
									<h3 className="pt-3 text-xl font-semibold tracking-tight">
										{reason.title}
									</h3>
									<p className="leading-relaxed text-muted">{reason.text}</p>
								</article>
							</Reveal>
						))}
					</div>
				</section>

				<section
					aria-labelledby="why-built"
					className="border-y border-line bg-surface/50"
				>
					<div className="mx-auto max-w-6xl space-y-12 px-4 py-20 md:px-8 md:py-28">
						<Reveal>
							<SectionTitle
								id="why-built"
								eyebrow={content.eyebrow}
								title={content.builtTitle}
								text={content.builtText}
							/>
						</Reveal>
						<ul className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
							{products.map((product) => (
								<li key={product.slug} className="bg-bg">
									<Link
										to="/produtos/$slug"
										params={{ slug: product.slug }}
										style={{ "--accent": product.accent } as CSSProperties}
										className="group flex h-full flex-col gap-2 p-6 transition hover:bg-[radial-gradient(100%_100%_at_0%_0%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]"
									>
										<span className="flex items-center justify-between text-lg font-semibold">
											{product.name}
											<ArrowUpRight
												size={16}
												className="text-muted transition group-hover:rotate-45 group-hover:text-ink"
											/>
										</span>
										<span className="text-sm text-muted">
											{product.category}
										</span>
									</Link>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section
					aria-labelledby="why-process"
					className="mx-auto max-w-6xl space-y-12 px-4 py-20 md:px-8 md:py-28"
				>
					<Reveal>
						<SectionTitle
							id="why-process"
							eyebrow={content.eyebrow}
							title={content.processTitle}
						/>
					</Reveal>
					<ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
						{content.steps.map((step, i) => (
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

				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
