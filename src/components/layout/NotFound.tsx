import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "#/components/brand/BrandMark";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { Eyebrow } from "#/components/ui/Eyebrow";
import { m } from "#/paraglide/messages";

export function NotFound() {
	return (
		<>
			<Header />
			<main>
				<section className="relative grid min-h-[70vh] place-items-center overflow-hidden px-4 py-24">
					<div
						aria-hidden
						className="bg-grid pointer-events-none absolute inset-0 -z-10"
					/>
					<BrandMark
						mono
						className="pointer-events-none absolute -z-10 size-[min(80vw,560px)] text-line opacity-70"
					/>
					<div className="max-w-xl space-y-6 text-center">
						<Eyebrow className="justify-center">
							{m.not_found_eyebrow()}
						</Eyebrow>
						<h1 className="text-balance text-5xl font-semibold leading-none tracking-[-0.04em] md:text-6xl">
							{m.not_found_title()}
						</h1>
						<p className="text-lg text-muted">{m.not_found_text()}</p>
						<GlassButton
							asChild
							material="tinted"
							size="lg"
							icon={<ArrowLeft aria-hidden />}
							iconPosition="start"
							className="bg-cyan text-on-accent"
						>
							<Link to="/">{m.not_found_cta()}</Link>
						</GlassButton>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}
