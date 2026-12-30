import { useRef } from "react";
import { productScreens } from "#/data/products";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "#/lib/motion";
import { mobileShot, webShot } from "#/lib/shots";
import { m } from "#/paraglide/messages";

const WEB = productScreens.filter((p) => p.web);
const MOBILE = productScreens.filter((p) => p.mobile);

/** Two rows of real product screens running opposite ways; scroll speed pushes them (and reverses them). */
export function MarqueeSection() {
	const root = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();
			mm.add(MOTION, () => {
				const rows = gsap.utils
					.toArray<HTMLElement>(".mq-track")
					.map((el, i) =>
						gsap.fromTo(
							el,
							{ xPercent: i ? -50 : 0 },
							{ xPercent: i ? 0 : -50, duration: 60, ease: "none", repeat: -1 },
						),
					);
				const st = ScrollTrigger.create({
					trigger: root.current,
					start: "top bottom",
					end: "bottom top",
					onUpdate: (s) => {
						const v = gsap.utils.clamp(-6, 6, s.getVelocity() / 260);
						for (const r of rows) {
							gsap.to(r, {
								timeScale: (s.direction || 1) * (1 + Math.abs(v)),
								duration: 0.25,
								overwrite: true,
							});
							gsap.to(r, {
								timeScale: s.direction || 1,
								duration: 1.4,
								delay: 0.25,
								overwrite: false,
							});
						}
					},
				});
				gsap.from(".mq-row", {
					opacity: 0,
					y: 60,
					stagger: 0.15,
					scrollTrigger: { trigger: root.current, start: "top 85%" },
				});
				return () => st.kill();
			});
		},
		{ scope: root },
	);

	return (
		<section
			ref={root}
			aria-label={m.marquee_aria()}
			className="relative space-y-5 overflow-hidden py-10 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
		>
			<div className="mq-row overflow-hidden">
				<div className="mq-track flex w-max gap-5">
					{[...WEB, ...WEB].map((p, i) => (
						<img
							// biome-ignore lint/suspicious/noArrayIndexKey: the list is doubled for the endless loop
							key={i}
							{...webShot(p.web ?? "")}
							sizes="420px"
							alt={i < WEB.length ? p.name : ""}
							aria-hidden={i >= WEB.length}
							loading="lazy"
							width={1280}
							height={800}
							className="aspect-[16/10] h-52 w-auto rounded-2xl object-cover object-top ring-1 ring-line transition duration-500 hover:scale-[1.03] md:h-64"
						/>
					))}
				</div>
			</div>
			<div className="mq-row overflow-hidden">
				<div className="mq-track flex w-max gap-5">
					{[...MOBILE, ...MOBILE].map((p, i) => (
						<img
							// biome-ignore lint/suspicious/noArrayIndexKey: the list is doubled for the endless loop
							key={i}
							{...mobileShot(p.mobile ?? "")}
							sizes="160px"
							alt={i < MOBILE.length ? p.name : ""}
							aria-hidden={i >= MOBILE.length}
							loading="lazy"
							width={420}
							height={840}
							className="aspect-[1/2] h-72 w-auto rounded-3xl object-cover object-top ring-1 ring-line transition duration-500 hover:scale-[1.03] md:h-80"
						/>
					))}
				</div>
			</div>
		</section>
	);
}
