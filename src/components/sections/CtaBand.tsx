import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BrandMark } from "#/components/brand/BrandMark";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { Reveal } from "#/components/ui/Reveal";
import { whatsappLink } from "#/data/site";
import { m } from "#/paraglide/messages";

/** The closing call to action on every page except Contact. */
export function CtaBand() {
	return (
		<section className="pb-28">
			<Reveal className="mx-auto max-w-6xl px-4 md:px-8">
				<div className="relative flex flex-col gap-8 overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(120%_120%_at_100%_0%,var(--or-glow),transparent_60%)] p-8 md:flex-row md:items-center md:justify-between md:p-12">
					<div className="relative max-w-xl space-y-4">
						<h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] md:text-5xl">
							{m.cta_title()}
						</h2>
						<p className="text-lg text-muted">{m.cta_text()}</p>
					</div>
					<div className="relative flex flex-col gap-3 sm:flex-row">
						<GlassButton
							asChild
							material="tinted"
							size="lg"
							icon={<ArrowRight aria-hidden />}
							className="bg-cyan text-on-accent"
						>
							<Link to="/contacto" data-umami-event="cta-contact">
								{m.nav_cta()}
							</Link>
						</GlassButton>
						<GlassButton asChild size="lg" icon={<MessageCircle aria-hidden />}>
							<a
								href={whatsappLink}
								target="_blank"
								rel="noreferrer"
								data-umami-event="whatsapp"
							>
								{m.cta_whatsapp()}
							</a>
						</GlassButton>
					</div>
					<BrandMark className="pointer-events-none absolute -bottom-20 -right-10 size-64 text-line opacity-60" />
				</div>
			</Reveal>
		</section>
	);
}
