import { useState } from "react";
import { type TechCategoryId, techCategories, techs } from "#/data/tech";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";
import { TechLogo } from "./TechLogo";

type Filter = TechCategoryId | "all";

/**
 * Every technology, grouped by area. The chips filter the grid; with "All"
 * each area gets its own heading and a line on why we use it.
 */
export function TechExplorer() {
	const locale = getLocale();
	const [filter, setFilter] = useState<Filter>("all");
	const groups = techCategories.filter(
		(c) => filter === "all" || c.id === filter,
	);
	const shown = techs.filter((t) => filter === "all" || t.category === filter);

	return (
		<div className="space-y-10">
			<div className="flex flex-wrap items-center justify-between gap-4">
				{/* biome-ignore lint/a11y/useSemanticElements: a labelled group of toggle buttons */}
				<div
					role="group"
					aria-label={m.tech_filter_aria()}
					className="flex flex-wrap gap-2"
				>
					{(["all", ...techCategories.map((c) => c.id)] as Filter[]).map(
						(id) => {
							const count =
								id === "all"
									? techs.length
									: techs.filter((t) => t.category === id).length;
							const label =
								id === "all"
									? m.tech_filter_all()
									: techCategories.find((c) => c.id === id)?.label[locale];
							return (
								<button
									key={id}
									type="button"
									aria-pressed={filter === id}
									onClick={() => setFilter(id)}
									className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-muted transition hover:text-ink aria-pressed:border-transparent aria-pressed:bg-ink aria-pressed:text-bg"
								>
									{label}
									<span className="text-xs opacity-60">{count}</span>
								</button>
							);
						},
					)}
				</div>
				<p className="text-sm text-muted" aria-live="polite">
					{m.tech_count({ count: shown.length })}
				</p>
			</div>

			<div className="space-y-12">
				{groups.map((group) => {
					const items = techs.filter((t) => t.category === group.id);
					return (
						<section
							key={group.id}
							aria-labelledby={`tech-${group.id}`}
							className="grid gap-6 lg:grid-cols-[260px_1fr]"
						>
							<div className="space-y-2">
								<h3
									id={`tech-${group.id}`}
									className="text-xl font-semibold tracking-tight"
								>
									{group.label[locale]}
								</h3>
								<p className="text-sm leading-relaxed text-muted">
									{group.text[locale]}
								</p>
							</div>
							<ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
								{items.map((tech, i) => (
									<li
										key={tech.id}
										className="tech-tile"
										style={{ animationDelay: `${i * 40}ms` }}
									>
										<div
											className={cn(
												"group flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 hover:border-line-strong",
											)}
										>
											<span className="grid size-11 place-items-center rounded-xl bg-bg ring-1 ring-line transition duration-300 group-hover:scale-110">
												<TechLogo tech={tech} className="size-6 text-[11px]" />
											</span>
											<span className="space-y-1">
												<span className="block font-semibold">{tech.name}</span>
												<span className="block text-sm leading-snug text-muted">
													{tech.use[locale]}
												</span>
											</span>
										</div>
									</li>
								))}
							</ul>
						</section>
					);
				})}
			</div>
		</div>
	);
}
