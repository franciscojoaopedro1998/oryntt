import { useRef } from "react";
import { Eyebrow } from "#/components/ui/Eyebrow";
import { gsap, MOTION, split, useGSAP } from "#/lib/motion";
import { m } from "#/paraglide/messages";

/** The belief, lit word by word as it scrolls past. */
export function ManifestoSection() {
	const root = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();
			mm.add(MOTION, () => {
				const text = split(".manifesto-text", {
					type: "words",
					// Word spans read fine as they are; an aria-label is not allowed on <p>.
					aria: "none",
				});
				gsap.fromTo(
					text.words,
					{ opacity: 0.14 },
					{
						opacity: 1,
						ease: "none",
						stagger: 0.1,
						scrollTrigger: {
							trigger: ".manifesto-text",
							start: "top 80%",
							end: "bottom 45%",
							scrub: true,
						},
					},
				);
				return () => text.revert();
			});
		},
		{ scope: root },
	);

	return (
		<section
			ref={root}
			className="relative overflow-hidden px-4 py-32 md:px-8 md:py-44"
		>
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--or-glow-2),transparent)]"
			/>
			<div className="mx-auto max-w-5xl space-y-10">
				<Eyebrow>{m.manifesto_eyebrow()}</Eyebrow>
				<p className="manifesto-text text-balance text-[clamp(2.2rem,5.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
					{m.manifesto_p_1()}{" "}
					<span className="text-blade">{m.manifesto_p_2()}</span>
				</p>
				<p className="max-w-xl text-lg leading-relaxed text-muted">
					{m.manifesto_bottom()}
				</p>
			</div>
		</section>
	);
}
