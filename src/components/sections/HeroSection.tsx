import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { GlassCard } from "#/components/liquid-glass/glass-card";
import { productScreens } from "#/data/products";
import { site } from "#/data/site";
import { gsap, MOTION, split, useGSAP } from "#/lib/motion";
import { m } from "#/paraglide/messages";

/** Products with a desktop screen, shown in turn in the hero window. */
const WINDOW = productScreens.filter((p) => p.web);

/** Phones around the window: position, size, tilt and depth (mouse and scroll parallax). */
const ORBIT = [
	{ slug: "yennda", cls: "left-[-3%] top-[10%] w-[15%]", r: -9, d: 1.3 },
	{ slug: "buques", cls: "left-[7%] bottom-[-14%] w-[13%]", r: 6, d: 0.9 },
	{ slug: "panelaxpress", cls: "right-[-2%] top-[4%] w-[14%]", r: 8, d: 1.2 },
	{ slug: "mona", cls: "right-[8%] bottom-[-16%] w-[13%]", r: -6, d: 1 },
].map((o) => ({
	...o,
	src: productScreens.find((p) => p.slug === o.slug)?.mobile ?? "",
}));

const CYCLE_MS = 3600;

export function HeroSection() {
	const root = useRef<HTMLElement>(null);
	const [shot, setShot] = useState(0);

	// The window walks through the products. It pauses for reduced motion.
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const id = window.setInterval(
			() => setShot((i) => (i + 1) % WINDOW.length),
			CYCLE_MS,
		);
		return () => window.clearInterval(id);
	}, []);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();
			mm.add(MOTION, () => {
				const title = split(".hero-title", {
					type: "lines,words",
					mask: "lines",
				});
				const tl = gsap.timeline({ delay: 0.15 });
				tl.from(".hero-chip", { y: 20, opacity: 0, duration: 0.8 })
					.from(
						title.words,
						{ yPercent: 110, duration: 1.2, stagger: 0.07 },
						"<0.1",
					)
					.from(
						".hero-sub, .hero-cta, .hero-note",
						{ y: 24, opacity: 0, stagger: 0.08 },
						"<0.5",
					)
					.from(
						".hero-window",
						{ y: 160, rotateX: 38, opacity: 0, duration: 1.6 },
						"<0.1",
					)
					.from(
						".hero-art",
						{
							scale: 0.2,
							opacity: 0,
							duration: 1.4,
							stagger: { each: 0.08, from: "random" },
							ease: "back.out(1.6)",
						},
						"<0.35",
					);

				// The window straightens and comes closer on scroll; the phones rise at their own speed.
				gsap.to(".hero-window", {
					rotateX: 0,
					scale: 1.04,
					ease: "none",
					scrollTrigger: {
						trigger: ".hero-stage",
						start: "top 85%",
						end: "bottom 30%",
						scrub: true,
					},
				});
				for (const el of gsap.utils.toArray<HTMLElement>(".hero-art")) {
					gsap.to(el, {
						yPercent: -50 * Number(el.dataset.depth),
						ease: "none",
						scrollTrigger: {
							trigger: ".hero-stage",
							start: "top bottom",
							end: "bottom top",
							scrub: true,
						},
					});
				}

				// Mouse parallax: each phone follows the pointer at its own depth.
				const movers = gsap.utils
					.toArray<HTMLElement>(".hero-art-inner")
					.map((el) => ({
						x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
						y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
						d: Number(el.dataset.depth),
					}));
				const onMove = (e: PointerEvent) => {
					const nx = e.clientX / innerWidth - 0.5;
					const ny = e.clientY / innerHeight - 0.5;
					for (const mv of movers) {
						mv.x(nx * 46 * mv.d);
						mv.y(ny * 32 * mv.d);
					}
				};
				addEventListener("pointermove", onMove);
				return () => {
					removeEventListener("pointermove", onMove);
					title.revert();
				};
			});
		},
		{ scope: root },
	);

	const current = WINDOW[shot];

	return (
		<section
			ref={root}
			id="inicio"
			aria-labelledby="hero-title"
			className="relative overflow-x-clip px-4 pb-24 pt-16 md:px-8 lg:pt-24"
		>
			{/* Light and grid behind the title. */}
			<div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
				<div className="bg-grid absolute inset-0" />
				<div className="absolute left-1/2 top-[-12%] h-[620px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--or-glow),transparent)]" />
				<div className="absolute right-[8%] top-[28%] h-[380px] w-[480px] rounded-full bg-[radial-gradient(closest-side,var(--or-glow-2),transparent)]" />
			</div>

			<div className="mx-auto max-w-4xl space-y-7 text-center">
				<p className="hero-chip inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
					<span className="size-1.5 animate-pulse rounded-full bg-green" />
					{m.hero_eyebrow()}
				</p>

				<h1
					id="hero-title"
					className="hero-title text-balance text-[clamp(3rem,9vw,7.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
				>
					<span className="sr-only">{site.fullName}: </span>
					{m.hero_title_1()}{" "}
					<span className="text-blade">{m.hero_title_2()}</span>
				</h1>

				<p className="hero-sub mx-auto max-w-xl text-pretty text-lg leading-relaxed text-muted md:text-xl">
					{m.hero_lead()}
				</p>

				<div className="hero-cta flex flex-col items-center justify-center gap-3 sm:flex-row">
					<GlassButton
						asChild
						material="tinted"
						size="lg"
						icon={<ArrowDown aria-hidden />}
						className="bg-cyan text-on-accent"
					>
						<a href="#produtos">{m.hero_cta_primary()}</a>
					</GlassButton>
					<GlassButton asChild size="lg" icon={<ArrowRight aria-hidden />}>
						<a href="#contacto">{m.nav_cta()}</a>
					</GlassButton>
				</div>

				<p className="hero-note text-sm text-muted">{m.hero_note()}</p>
			</div>

			<div className="hero-stage relative mx-auto mt-20 max-w-6xl [perspective:1600px] md:mt-24">
				<div className="hero-window relative z-10 mx-auto w-full origin-top [transform-style:preserve-3d] sm:w-[78%]">
					<GlassCard tint={0.3} className="rounded-[26px] p-2 md:p-2.5">
						<div
							className="flex items-center gap-1.5 px-3 pb-2 pt-1"
							aria-hidden
						>
							<span className="size-2.5 rounded-full bg-[#ff5f57]" />
							<span className="size-2.5 rounded-full bg-[#febc2e]" />
							<span className="size-2.5 rounded-full bg-[#28c840]" />
							<span className="mx-auto min-w-40 rounded-full bg-ink/5 px-6 py-0.5 text-center text-[11px] text-muted">
								{current.domain}
							</span>
						</div>
						<div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-surface">
							{WINDOW.map((p, i) => (
								<img
									key={p.slug}
									src={p.web ?? ""}
									alt={i === shot ? `${p.name}: ${p.domain}` : ""}
									aria-hidden={i !== shot}
									data-on={i === shot}
									width={1280}
									height={800}
									loading={i === 0 ? "eager" : "lazy"}
									className="hero-shot absolute inset-0 size-full object-cover object-top"
								/>
							))}
						</div>
					</GlassCard>

					{/* Which product is on screen, and a way to jump to another. */}
					<div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
						{WINDOW.map((p, i) => (
							<button
								key={p.slug}
								type="button"
								onClick={() => setShot(i)}
								aria-pressed={i === shot}
								className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium text-muted transition hover:text-ink aria-pressed:bg-ink/10 aria-pressed:text-ink"
							>
								{p.name}
							</button>
						))}
					</div>
				</div>

				{ORBIT.map((a) => (
					<div
						key={a.slug}
						data-depth={a.d}
						className={`hero-art absolute z-20 hidden md:block ${a.cls}`}
						style={{ rotate: `${a.r}deg` }}
						aria-hidden
					>
						<div data-depth={a.d} className="hero-art-inner">
							<div className="rounded-[26px] bg-[#0b141c] p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
								<img
									src={a.src}
									alt=""
									width={420}
									height={840}
									className="aspect-[1/2] w-full rounded-[20px] object-cover object-top"
								/>
							</div>
						</div>
					</div>
				))}

				<div
					aria-hidden
					className="absolute inset-x-[12%] -bottom-6 -z-10 h-40 rounded-full bg-cyan/25 blur-[90px]"
				/>
			</div>
		</section>
	);
}
