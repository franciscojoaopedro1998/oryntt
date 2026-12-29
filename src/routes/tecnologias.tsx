import { createFileRoute } from "@tanstack/react-router";
import { Bot, UserCheck } from "lucide-react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { CtaBand } from "#/components/sections/CtaBand";
import { Pipeline } from "#/components/tech/Pipeline";
import { TechExplorer } from "#/components/tech/TechExplorer";
import { TechLogo } from "#/components/tech/TechLogo";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { techById, techs } from "#/data/tech";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/tecnologias")({
	head: () =>
		pageHead({
			path: "/tecnologias",
			title: m.meta_tech_title(),
			description: m.meta_tech_description(),
			jsonLd: [
				{
					"@type": "WebPage",
					"@id": `${absoluteUrl("/tecnologias")}#page`,
					url: absoluteUrl("/tecnologias"),
					name: m.meta_tech_title(),
					description: m.meta_tech_description(),
					about: { "@id": organizationId },
					// The technologies, as things the page is about.
					mentions: techs.map((t) => ({ "@type": "Thing", name: t.name })),
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_tech(), "/tecnologias"],
				]),
			],
		}),
	component: TechPage,
});

const AI_TOOLS = ["claude-code", "codex", "mastra"];

function TechPage() {
	const locale = getLocale();

	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[{ label: m.nav_home(), to: "/" }, { label: m.nav_tech() }]}
					eyebrow={m.tech_eyebrow()}
					title={
						<>
							{m.tech_title_1()}{" "}
							<span className="text-accent-gradient">{m.tech_title_2()}</span>
						</>
					}
					lead={m.tech_lead()}
				/>

				<section className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
					<Reveal>
						<TechExplorer />
					</Reveal>
				</section>

				{/* How AI fits into the work. */}
				<section
					aria-labelledby="ai-title"
					className="border-y border-line bg-surface/50"
				>
					<div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 md:px-8 lg:grid-cols-2 lg:items-center">
						<Reveal className="space-y-6">
							<SectionTitle
								id="ai-title"
								eyebrow="IA · LLM"
								title={m.tech_ai_title()}
								text={m.tech_ai_text()}
							/>
						</Reveal>
						<Reveal delay={120}>
							<div className="relative overflow-hidden rounded-[32px] border border-line bg-bg p-6 md:p-8">
								<div
									aria-hidden
									className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[radial-gradient(closest-side,var(--or-glow),transparent)]"
								/>
								{/* Agents propose, a person approves. */}
								<ol className="relative space-y-3">
									{AI_TOOLS.map((id) => {
										const tech = techById(id);
										if (!tech) return null;
										return (
											<li
												key={id}
												className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4"
											>
												<span className="grid size-12 shrink-0 place-items-center rounded-xl bg-bg ring-1 ring-line">
													<TechLogo
														tech={tech}
														className="size-7 text-[12px]"
													/>
												</span>
												<span className="min-w-0 flex-1">
													<span className="block font-semibold">
														{tech.name}
													</span>
													<span className="block text-sm text-muted">
														{tech.use[locale]}
													</span>
												</span>
												<Bot
													aria-hidden
													className="size-5 shrink-0 text-muted"
												/>
											</li>
										);
									})}
									<li className="flex items-center gap-4 rounded-2xl border border-cyan/40 bg-[color-mix(in_srgb,var(--or-cyan)_10%,transparent)] p-4">
										<span className="bg-blade grid size-12 shrink-0 place-items-center rounded-xl text-on-accent">
											<UserCheck aria-hidden className="size-6" />
										</span>
										<span className="min-w-0 flex-1">
											<span className="block font-semibold">
												{m.tech_human_title()}
											</span>
											<span className="block text-sm text-muted">
												{m.tech_human_text()}
											</span>
										</span>
									</li>
								</ol>
							</div>
						</Reveal>
					</div>
				</section>

				<section
					aria-labelledby="pipeline-title"
					className="mx-auto max-w-6xl space-y-12 px-4 py-24 md:px-8 md:py-28"
				>
					<Reveal>
						<SectionTitle
							id="pipeline-title"
							eyebrow={m.tech_eyebrow()}
							title={m.tech_pipeline_title()}
							text={m.tech_pipeline_text()}
						/>
					</Reveal>
					<Reveal>
						<Pipeline />
					</Reveal>
				</section>

				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
