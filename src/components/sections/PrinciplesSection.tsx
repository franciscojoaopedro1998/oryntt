import { BrandMark } from "#/components/brand/BrandMark";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { principleContent } from "#/data/principles";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

/** The name is the philosophy: each letter of ORYNTT is one principle. */
export function PrinciplesSection() {
	const principles = principleContent[getLocale()];

	return (
		<section
			id="principios"
			aria-labelledby="principios-title"
			className="border-y border-line bg-surface/50"
		>
			<div className="mx-auto max-w-6xl space-y-14 px-4 py-28 md:px-8 md:py-36">
				<Reveal>
					<SectionTitle
						id="principios-title"
						eyebrow={m.principles_eyebrow()}
						title={
							<>
								{m.principles_title_1()}{" "}
								<span className="text-accent-gradient">
									{m.principles_title_2()}
								</span>
							</>
						}
						text={m.principles_description()}
					/>
				</Reveal>

				<ol className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
					{principles.map((principle, i) => (
						<li key={`${principle.letter}-${principle.word}`} className="bg-bg">
							<Reveal className="h-full" delay={(i % 3) * 80}>
								<article className="group relative h-full space-y-6 p-8 transition duration-500 hover:bg-[radial-gradient(100%_80%_at_0%_0%,var(--or-glow),transparent_70%)] md:p-10">
									<span
										aria-hidden
										className="font-wordmark flex h-[1em] items-center text-7xl leading-none text-ink/90 transition duration-500 group-hover:text-blade md:text-8xl"
									>
										{principle.letter === "O" ? (
											<BrandMark className="size-[0.82em]" />
										) : (
											principle.letter
										)}
									</span>
									<div className="space-y-2">
										<h3 className="text-xl font-semibold tracking-tight">
											{principle.pt || principle.word}
										</h3>
										{principle.pt ? (
											<p
												lang="en"
												className="text-sm font-semibold text-accent-soft"
											>
												{principle.word}
											</p>
										) : null}
										<p className="leading-relaxed text-muted">
											{principle.text}
										</p>
									</div>
								</article>
							</Reveal>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
