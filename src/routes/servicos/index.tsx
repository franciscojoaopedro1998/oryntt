import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { CtaBand } from "#/components/sections/CtaBand";
import { ServiceExplorer } from "#/components/services/ServiceExplorer";
import { Pipeline } from "#/components/tech/Pipeline";
import { TechLogo } from "#/components/tech/TechLogo";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { getServices, includedContent } from "#/data/services";
import { techById } from "#/data/tech";
import { whyContent } from "#/data/why";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/servicos/")({
	head: () => {
		const services = getServices(getLocale());
		return pageHead({
			path: "/servicos",
			title: m.meta_services_title(),
			description: m.meta_services_description(),
			jsonLd: [
				{
					"@type": "CollectionPage",
					"@id": `${absoluteUrl("/servicos")}#page`,
					url: absoluteUrl("/servicos"),
					name: m.meta_services_title(),
					description: m.meta_services_description(),
					publisher: { "@id": organizationId },
					mainEntity: {
						"@type": "ItemList",
						itemListElement: services.map((s, i) => ({
							"@type": "ListItem",
							position: i + 1,
							url: absoluteUrl(`/servicos/${s.slug}`),
							name: s.name,
						})),
					},
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_services(), "/servicos"],
				]),
			],
		});
	},
	component: ServicesPage,
});

function ServicesPage() {
	const locale = getLocale();
	const included = includedContent[locale];
	const { steps, processTitle } = whyContent[locale];

	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[
						{ label: m.nav_home(), to: "/" },
						{ label: m.nav_services() },
					]}
					eyebrow={m.services_eyebrow()}
					title={
						<>
							{m.services_title_1()}{" "}
							<span className="text-accent-gradient">
								{m.services_title_2()}
							</span>
						</>
					}
					lead={m.services_lead()}
				/>

				<section className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
					<Reveal>
						<ServiceExplorer />
					</Reveal>
				</section>

				{/* Every project, whatever the service. */}
				<section
					aria-labelledby="included-title"
					className="border-y border-line bg-surface/50"
				>
					<div className="mx-auto max-w-6xl space-y-12 px-4 py-24 md:px-8">
						<Reveal>
							<SectionTitle
								id="included-title"
								eyebrow={m.services_eyebrow()}
								title={m.services_included_title()}
							/>
						</Reveal>
						<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
							{included.map((item, i) => (
								<li key={item.title}>
									<Reveal
										delay={i * 80}
										className="flex h-full flex-col gap-4 rounded-[28px] border border-line bg-bg p-7"
									>
										<div className="flex -space-x-1.5">
											{item.tech.map((id) => {
												const tech = techById(id);
												return tech ? (
													<span
														key={id}
														title={tech.name}
														className="grid size-10 place-items-center rounded-full bg-surface ring-2 ring-bg"
													>
														<TechLogo
															tech={tech}
															className="size-5 text-[10px]"
														/>
													</span>
												) : null;
											})}
											{item.tech.length === 0 && (
												<span className="bg-blade grid size-10 place-items-center rounded-full text-on-accent">
													<ArrowRight size={18} aria-hidden />
												</span>
											)}
										</div>
										<h3 className="text-xl font-semibold tracking-tight">
											{item.title}
										</h3>
										<p className="leading-relaxed text-muted">{item.text}</p>
									</Reveal>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section
					aria-labelledby="pipeline-title"
					className="mx-auto max-w-6xl space-y-12 px-4 py-24 md:px-8 md:py-28"
				>
					<Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
						<SectionTitle
							id="pipeline-title"
							eyebrow={m.nav_tech()}
							title={m.tech_pipeline_title()}
							text={m.tech_pipeline_text()}
						/>
						<Link
							to="/tecnologias"
							className="group inline-flex shrink-0 items-center gap-2 font-semibold"
						>
							{m.home_tech_link()}
							<ArrowRight
								size={18}
								className="transition group-hover:translate-x-1"
							/>
						</Link>
					</Reveal>
					<Reveal>
						<Pipeline />
					</Reveal>
				</section>

				<section
					aria-labelledby="process-title"
					className="mx-auto max-w-6xl space-y-12 px-4 pb-28 md:px-8"
				>
					<Reveal>
						<SectionTitle
							id="process-title"
							eyebrow={m.services_eyebrow()}
							title={processTitle}
						/>
					</Reveal>
					<ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
						{steps.map((step, i) => (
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
