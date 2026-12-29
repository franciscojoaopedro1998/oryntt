import { Link } from "@tanstack/react-router";
import {
	AppWindow,
	ArrowRight,
	Check,
	Globe,
	type LucideIcon,
	ServerCog,
	Smartphone,
} from "lucide-react";
import { type CSSProperties, useId, useState } from "react";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { TechChip } from "#/components/tech/TechChip";
import { getProducts } from "#/data/products";
import { getServices, type ServiceIcon as Icon } from "#/data/services";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const serviceIcons: Record<Icon, LucideIcon> = {
	mobile: Smartphone,
	api: ServerCog,
	web: Globe,
	pwa: AppWindow,
};

export function ServiceIcon({
	icon,
	className,
}: {
	icon: Icon;
	className?: string;
}) {
	const Svg = serviceIcons[icon];
	return <Svg aria-hidden className={className} />;
}

/**
 * Tabs on the left, the chosen service on the right: what we deliver, the
 * technology and our own products built that way. Arrow keys move between tabs.
 */
export function ServiceExplorer() {
	const locale = getLocale();
	const services = getServices(locale);
	const products = getProducts(locale);
	const [active, setActive] = useState(0);
	const base = useId();
	const service = services[active];

	const onKey = (e: React.KeyboardEvent) => {
		const dir =
			e.key === "ArrowDown" || e.key === "ArrowRight"
				? 1
				: e.key === "ArrowUp" || e.key === "ArrowLeft"
					? -1
					: 0;
		if (!dir) return;
		e.preventDefault();
		const next = (active + dir + services.length) % services.length;
		setActive(next);
		document.getElementById(`${base}-tab-${next}`)?.focus();
	};

	return (
		<div className="grid gap-5 lg:grid-cols-[minmax(0,360px)_1fr]">
			<div
				role="tablist"
				aria-label={m.services_pick_aria()}
				aria-orientation="vertical"
				onKeyDown={onKey}
				className="grid grid-cols-2 gap-2 lg:flex lg:flex-col"
			>
				{services.map((s, i) => (
					<button
						key={s.slug}
						id={`${base}-tab-${i}`}
						type="button"
						role="tab"
						aria-selected={i === active}
						aria-controls={`${base}-panel`}
						tabIndex={i === active ? 0 : -1}
						onClick={() => setActive(i)}
						style={{ "--accent": s.accent } as CSSProperties}
						className={cn(
							"group flex cursor-pointer flex-col items-start gap-3 rounded-3xl border p-4 text-left transition lg:flex-row lg:gap-4 lg:p-5",
							i === active
								? "border-line-strong bg-surface shadow-[0_30px_60px_-40px_var(--accent)]"
								: "border-line hover:border-line-strong hover:bg-surface/50",
						)}
					>
						<span
							className={cn(
								"grid size-11 shrink-0 place-items-center rounded-2xl transition",
								i === active
									? "bg-[var(--accent)] text-on-accent"
									: "bg-surface-raised text-muted group-hover:text-ink",
							)}
						>
							<ServiceIcon icon={s.icon} className="size-5" />
						</span>
						<span className="space-y-1">
							<span className="block font-semibold leading-tight tracking-tight lg:text-lg">
								{s.name}
							</span>
							<span className="hidden text-sm leading-snug text-muted lg:block">
								{s.short}
							</span>
						</span>
					</button>
				))}
			</div>

			<div
				key={service.slug}
				id={`${base}-panel`}
				role="tabpanel"
				aria-labelledby={`${base}-tab-${active}`}
				style={{ "--accent": service.accent } as CSSProperties}
				className="service-panel relative overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(110%_90%_at_100%_0%,color-mix(in_srgb,var(--accent)_20%,transparent),transparent_60%)] p-7 md:p-10"
			>
				<div className="space-y-8">
					<div className="space-y-4">
						<h3 className="text-balance text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
							{service.name}
						</h3>
						<p className="max-w-2xl text-lg leading-relaxed text-muted">
							{service.lead}
						</p>
					</div>

					<ul className="grid gap-3 sm:grid-cols-2">
						{service.deliverables.slice(0, 4).map((d) => (
							<li key={d.title} className="flex gap-3">
								<span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_25%,transparent)] text-[color-mix(in_srgb,var(--accent)_80%,var(--or-ink))]">
									<Check size={12} strokeWidth={3} aria-hidden />
								</span>
								<span>
									<span className="block font-semibold">{d.title}</span>
									<span className="block text-sm text-muted">{d.text}</span>
								</span>
							</li>
						))}
					</ul>

					<div className="flex flex-wrap gap-2">
						{service.stack.map((id) => (
							<TechChip key={id} id={id} />
						))}
					</div>

					<div className="flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
						<p className="text-sm text-muted">
							<span className="font-semibold text-ink">
								{m.services_examples_title()}:
							</span>{" "}
							{service.examples
								.map((slug) => products.find((p) => p.slug === slug)?.name)
								.filter(Boolean)
								.join(" · ")}
						</p>
						<GlassButton asChild icon={<ArrowRight aria-hidden />}>
							<Link to="/servicos/$slug" params={{ slug: service.slug }}>
								{m.services_explore()}
							</Link>
						</GlassButton>
					</div>
				</div>
			</div>
		</div>
	);
}
