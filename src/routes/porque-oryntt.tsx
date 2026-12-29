import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import type { CSSProperties } from "react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { Eyebrow, SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getProducts } from "#/data/products";
import { whatsappLink } from "#/data/site";
import { whyContent } from "#/data/why";
import { useHomeHref } from "#/lib/home-href";
import { pageHead } from "#/lib/seo";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/porque-oryntt")({
	head: () => {
		const { meta } = whyContent[getLocale()];
		return pageHead({
			path: "/porque-oryntt",
			title: meta.title,
			description: meta.description,
		});
	},
	component: WhyPage,
});

function WhyPage() {
	const locale = getLocale();
	const content = whyContent[locale];
	const homeHref = useHomeHref();
	const liveProducts = getProducts(locale).filter((p) => p.href);

	return (
		<>
			<Header />
			<main>
				<section className="relative overflow-hidden px-4 pb-20 pt-20 md:px-8 md:pt-28">
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 -z-10"
					>
						<div className="bg-grid absolute inset-0" />
						<div className="absolute left-[20%] top-[-20%] h-[560px] w-[820px] rounded-full bg-[radial-gradient(closest-side,var(--or-glow),transparent)]" />
					</div>
					<Reveal className="mx-auto max-w-6xl space-y-8">
						<Eyebrow>{content.eyebrow}</Eyebrow>
						<h1 className="max-w-4xl text-balance text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.045em]">
							{content.title}
						</h1>
						<p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted">
							{content.lead}
						</p>
					</Reveal>
				</section>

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
							{liveProducts.map((product) => (
								<li key={product.slug} className="bg-bg">
									<a
										href={product.href ?? undefined}
										target="_blank"
										rel="noreferrer"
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
									</a>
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

				<section className="px-4 pb-28 md:px-8">
					<Reveal className="mx-auto max-w-6xl">
						<div className="relative flex flex-col gap-8 overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(120%_120%_at_100%_0%,var(--or-glow),transparent_60%)] p-8 md:flex-row md:items-center md:justify-between md:p-12">
							<div className="max-w-xl space-y-4">
								<h2 className="text-balance text-4xl font-semibold tracking-[-0.035em]">
									{content.closeTitle}
								</h2>
								<p className="text-lg text-muted">{content.closeText}</p>
							</div>
							<div className="flex flex-col gap-3 sm:flex-row">
								<GlassButton
									asChild
									material="tinted"
									size="lg"
									icon={<ArrowRight aria-hidden />}
									className="bg-cyan text-on-accent"
								>
									<a href={homeHref("contacto")}>{content.closeCta}</a>
								</GlassButton>
								<GlassButton
									asChild
									size="lg"
									icon={<MessageCircle aria-hidden />}
								>
									<a href={whatsappLink} target="_blank" rel="noreferrer">
										{content.whatsapp}
									</a>
								</GlassButton>
							</div>
						</div>
					</Reveal>
				</section>
			</main>
			<Footer />
		</>
	);
}
