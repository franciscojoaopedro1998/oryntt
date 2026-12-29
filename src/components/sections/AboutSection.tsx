import { ArrowRight } from "lucide-react";
import { BrandMark } from "#/components/brand/BrandMark";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { m } from "#/paraglide/messages";
import { localizeHref } from "#/paraglide/runtime";

/** What ORYNTT does and why it exists, in one section. */
export function AboutSection() {
	return (
		<section
			id="sobre"
			aria-labelledby="sobre-title"
			className="mx-auto max-w-6xl space-y-14 px-4 pb-28 pt-4 md:px-8 md:pb-36"
		>
			<Reveal>
				<SectionTitle
					id="sobre-title"
					eyebrow={m.intro_eyebrow()}
					title={
						<>
							{m.intro_title_1()}{" "}
							<span className="text-accent-gradient">{m.intro_title_2()}</span>{" "}
							{m.intro_title_3()}
						</>
					}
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
						<a
							href={localizeHref("/porque-oryntt")}
							className="group inline-flex items-center gap-2 font-semibold text-ink"
						>
							{m.intro_link()}
							<ArrowRight
								size={18}
								className="transition group-hover:translate-x-1"
							/>
						</a>
					</article>
				</Reveal>
			</div>
		</section>
	);
}
