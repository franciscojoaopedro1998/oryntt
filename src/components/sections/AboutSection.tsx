import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "#/components/brand/BrandMark";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { m } from "#/paraglide/messages";

const introTitle = () => (
	<>
		{m.intro_title_1()}{" "}
		<span className="text-accent-gradient">{m.intro_title_2()}</span>{" "}
		{m.intro_title_3()}
	</>
);

/** Home: what ORYNTT does, in a few lines, and the way to the About page. */
export function AboutTeaser() {
	return (
		<section
			aria-labelledby="sobre-title"
			className="mx-auto grid max-w-6xl gap-10 px-4 pb-28 md:px-8 md:pb-36 lg:grid-cols-[1.3fr_1fr] lg:items-end"
		>
			<Reveal>
				<SectionTitle
					id="sobre-title"
					eyebrow={m.intro_eyebrow()}
					title={introTitle()}
					text={m.intro_p_1()}
				/>
			</Reveal>
			<Reveal delay={120} className="space-y-6">
				<p className="text-lg leading-relaxed text-muted">{m.intro_p_2()}</p>
				<GlassButton asChild size="lg" icon={<ArrowRight aria-hidden />}>
					<Link to="/sobre">{m.home_about_cta()}</Link>
				</GlassButton>
			</Reveal>
		</section>
	);
}

/** About page: what ORYNTT does and why it exists. */
export function AboutStory() {
	return (
		<section
			aria-labelledby="sobre-story"
			className="mx-auto max-w-6xl space-y-14 px-4 py-20 md:px-8 md:py-28"
		>
			<Reveal>
				<SectionTitle
					id="sobre-story"
					eyebrow={m.intro_eyebrow()}
					title={introTitle()}
					text={m.intro_p_1()}
				/>
			</Reveal>

			<div className="grid gap-5 md:grid-cols-5">
				<Reveal className="md:col-span-3">
					<article className="relative h-full overflow-hidden rounded-[28px] border border-line bg-surface p-8 md:p-10">
						<p className="text-sm font-semibold text-accent-soft">
							{m.about_eyebrow()}
						</p>
						<h3 className="mt-4 max-w-lg text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">
							{m.about_title_1()} {m.about_title_2()}
						</h3>
						<p className="mt-6 max-w-lg text-xl font-medium leading-relaxed">
							{m.about_lead()}
						</p>
						<p className="mt-4 max-w-lg leading-relaxed text-muted">
							{m.about_p_1()}
						</p>
						<BrandMark className="pointer-events-none absolute -right-16 -top-16 size-72 text-line opacity-60" />
					</article>
				</Reveal>

				<Reveal className="md:col-span-2" delay={120}>
					<article className="flex h-full flex-col justify-between gap-8 rounded-[28px] border border-line bg-[radial-gradient(120%_100%_at_100%_0%,var(--or-glow),transparent_60%)] p-8 md:p-10">
						<div className="space-y-4 leading-relaxed text-muted">
							<p>{m.about_p_2()}</p>
							<p>{m.intro_p_2()}</p>
						</div>
						<Link
							to="/porque-oryntt"
							className="group inline-flex items-center gap-2 font-semibold text-ink"
						>
							{m.footer_why_link()}
							<ArrowRight
								size={18}
								className="transition group-hover:translate-x-1"
							/>
						</Link>
					</article>
				</Reveal>
			</div>
		</section>
	);
}
