import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { processContent } from "#/data/process";
import { getLocale } from "#/paraglide/runtime";

/**
 * The five phases of a client project, joined by the blade line, followed by
 * typical timelines per service. Used on /servicos and /porque-oryntt.
 */
export function ProcessSection({ id = "process-title" }: { id?: string }) {
	const content = processContent[getLocale()];

	return (
		<section
			aria-labelledby={id}
			className="mx-auto max-w-6xl space-y-14 px-4 py-24 md:px-8 md:py-28"
		>
			<Reveal>
				<SectionTitle
					id={id}
					eyebrow={content.eyebrow}
					title={content.title}
					text={content.text}
				/>
			</Reveal>

			<ol className="process-track relative grid gap-4 lg:grid-cols-5 lg:gap-3">
				{content.steps.map((step, i) => (
					<li key={step.title} className="relative">
						<Reveal
							delay={i * 90}
							className="group relative flex h-full flex-col gap-4 rounded-[26px] border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-line-strong"
						>
							<div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-start">
								<span className="process-node grid size-11 place-items-center rounded-full border border-line-strong bg-bg text-sm font-semibold tabular-nums transition group-hover:border-transparent group-hover:bg-cyan group-hover:text-on-accent">
									{String(i + 1).padStart(2, "0")}
								</span>
								<span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-surface-raised px-3 py-1 text-xs font-semibold text-accent-soft">
									<Clock size={12} aria-hidden />
									{step.duration}
								</span>
							</div>
							<h3 className="text-lg font-semibold leading-snug tracking-tight">
								{step.title}
							</h3>
							<p className="flex-1 text-sm leading-relaxed text-muted">
								{step.text}
							</p>
							<p className="border-t border-line pt-4 text-sm">
								<span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
									{content.outputLabel}
								</span>
								<span className="mt-1 block font-medium">{step.output}</span>
							</p>
						</Reveal>
					</li>
				))}
			</ol>

			<Reveal className="space-y-5 rounded-[28px] border border-line p-6 md:p-8">
				<div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
					<h3 className="text-xl font-semibold tracking-tight">
						{content.timelinesTitle}
					</h3>
					<p className="max-w-md text-sm text-muted md:text-right">
						{content.timelinesNote}
					</p>
				</div>
				<ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{content.timelines.map((t) => (
						<li key={t.service}>
							<Link
								to="/servicos/$slug"
								params={{ slug: t.service }}
								className="group flex h-full items-center justify-between gap-3 rounded-2xl bg-surface px-5 py-4 transition hover:bg-surface-raised"
							>
								<span>
									<span className="block text-sm text-muted">{t.label}</span>
									<span className="block text-lg font-semibold tracking-tight">
										{t.range}
									</span>
								</span>
								<ArrowUpRight
									size={18}
									aria-hidden
									className="shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-ink"
								/>
							</Link>
						</li>
					))}
				</ul>
			</Reveal>
		</section>
	);
}
