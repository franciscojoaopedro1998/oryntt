import { Link, type LinkProps } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { m } from "#/paraglide/messages";

export interface Crumb {
	label: string;
	/** Internal path; the last crumb (the current page) has none. */
	to?: LinkProps["to"];
}

/** The trail at the top of inner pages. Mirrors the BreadcrumbList in the head. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
	return (
		<nav aria-label={m.breadcrumb_aria()}>
			<ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
				{trail.map((crumb, i) => (
					<li key={crumb.label} className="flex items-center gap-1.5">
						{i > 0 && (
							<ChevronRight size={14} aria-hidden className="opacity-60" />
						)}
						{crumb.to ? (
							<Link to={crumb.to} className="transition hover:text-ink">
								{crumb.label}
							</Link>
						) : (
							<span aria-current="page" className="text-ink">
								{crumb.label}
							</span>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}

/** Top of an inner page: trail, eyebrow, the page's one h1 and a lead. */
export function PageHero({
	trail,
	eyebrow,
	title,
	lead,
	children,
}: {
	trail: Crumb[];
	eyebrow: string;
	title: ReactNode;
	lead?: string;
	children?: ReactNode;
}) {
	return (
		<section className="relative overflow-hidden pb-16 pt-14 md:pb-20 md:pt-20">
			<div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
				<div className="bg-grid absolute inset-0" />
				<div className="absolute left-[15%] top-[-30%] h-[560px] w-[820px] rounded-full bg-[radial-gradient(closest-side,var(--or-glow),transparent)]" />
			</div>
			<Reveal className="mx-auto max-w-6xl space-y-8 px-4 md:px-8">
				<Breadcrumbs trail={trail} />
				<div className="space-y-6">
					<Eyebrow>{eyebrow}</Eyebrow>
					<h1 className="max-w-4xl text-balance text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.045em]">
						{title}
					</h1>
					{lead && (
						<p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted">
							{lead}
						</p>
					)}
				</div>
				{children}
			</Reveal>
		</section>
	);
}
