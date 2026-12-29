import { useEffect, useState } from "react";
import { pipeline, techById } from "#/data/tech";
import { cn } from "#/lib/utils";
import { getLocale } from "#/paraglide/runtime";
import { TechLogo } from "./TechLogo";

const STEP_MS = 3200;

/**
 * The path from code to production. It walks through the steps on its own;
 * hovering or choosing a step stops it there.
 */
export function Pipeline() {
	const locale = getLocale();
	const [active, setActive] = useState(0);
	const [held, setHeld] = useState(false);

	useEffect(() => {
		if (held) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const id = window.setInterval(
			() => setActive((i) => (i + 1) % pipeline.length),
			STEP_MS,
		);
		return () => window.clearInterval(id);
	}, [held]);

	const step = pipeline[active];

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: leaving the area only resumes the auto-advance; every step is a button
		<div
			className="grid gap-6 lg:grid-cols-[1.2fr_1fr]"
			onMouseLeave={() => setHeld(false)}
		>
			<ol className="relative space-y-2">
				{/* The line that joins the steps, filled up to the active one. */}
				<span
					aria-hidden
					className="absolute bottom-6 left-[27px] top-6 w-px bg-line-strong"
				/>
				<span
					aria-hidden
					className="bg-blade absolute left-[27px] top-6 w-px transition-all duration-700"
					style={{
						height: `calc((100% - 3rem) * ${active / (pipeline.length - 1)})`,
					}}
				/>
				{pipeline.map((s, i) => (
					<li key={s.id}>
						<button
							type="button"
							aria-pressed={i === active}
							onMouseEnter={() => {
								setHeld(true);
								setActive(i);
							}}
							onFocus={() => {
								setHeld(true);
								setActive(i);
							}}
							onClick={() => {
								setHeld(true);
								setActive(i);
							}}
							className={cn(
								"relative flex w-full cursor-pointer items-center gap-4 rounded-2xl p-3 text-left transition",
								i === active ? "bg-surface" : "hover:bg-surface/60",
							)}
						>
							<span
								className={cn(
									"relative z-10 grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold transition",
									i <= active
										? "border-transparent bg-cyan text-on-accent"
										: "border-line-strong bg-bg text-muted",
								)}
							>
								{i + 1}
							</span>
							<span
								className={cn(
									"text-lg font-semibold tracking-tight transition",
									i === active ? "text-ink" : "text-muted",
								)}
							>
								{s.title[locale]}
							</span>
						</button>
					</li>
				))}
			</ol>

			<div
				key={step.id}
				aria-live="polite"
				className="pipeline-panel flex flex-col justify-between gap-8 rounded-[28px] border border-line bg-[radial-gradient(120%_100%_at_100%_0%,var(--or-glow),transparent_60%)] p-8"
			>
				<div className="space-y-3">
					<p className="text-sm font-semibold text-accent-soft">
						{String(active + 1).padStart(2, "0")} /{" "}
						{String(pipeline.length).padStart(2, "0")}
					</p>
					<h3 className="text-3xl font-semibold tracking-[-0.03em]">
						{step.title[locale]}
					</h3>
					<p className="text-lg leading-relaxed text-muted">
						{step.text[locale]}
					</p>
				</div>
				<ul className="flex flex-wrap gap-3">
					{step.tech.map((id) => {
						const tech = techById(id);
						if (!tech) return null;
						return (
							<li
								key={id}
								className="inline-flex items-center gap-2.5 rounded-2xl border border-line bg-bg/60 px-4 py-3 font-semibold"
							>
								<TechLogo tech={tech} className="size-6 text-[11px]" />
								{tech.name}
							</li>
						);
					})}
				</ul>
			</div>
		</div>
	);
}
