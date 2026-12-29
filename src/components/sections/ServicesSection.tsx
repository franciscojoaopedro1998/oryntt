import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ServiceExplorer } from "#/components/services/ServiceExplorer";
import { TechMarquee } from "#/components/tech/TechMarquee";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { m } from "#/paraglide/messages";

/** Home: what we build for clients, explored service by service. */
export function ServicesSection() {
	return (
		<section
			aria-labelledby="servicos-title"
			className="border-y border-line bg-surface/40"
		>
			<div className="mx-auto max-w-6xl space-y-14 px-4 py-28 md:px-8 md:py-32">
				<Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<SectionTitle
						id="servicos-title"
						eyebrow={m.services_eyebrow()}
						title={
							<>
								{m.services_title_1()}{" "}
								<span className="text-accent-gradient">
									{m.services_title_2()}
								</span>
							</>
						}
						text={m.services_lead()}
					/>
					<Link
						to="/servicos"
						className="group inline-flex shrink-0 items-center gap-2 font-semibold"
					>
						{m.services_all()}
						<ArrowRight
							size={18}
							className="transition group-hover:translate-x-1"
						/>
					</Link>
				</Reveal>
				<Reveal>
					<ServiceExplorer />
				</Reveal>
			</div>
		</section>
	);
}

/** Home: the logos we build with, and the way to the technology page. */
export function TechStrip() {
	return (
		<section
			aria-labelledby="tech-strip-title"
			className="space-y-10 py-24 md:py-28"
		>
			<Reveal className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 md:flex-row md:items-end md:px-8">
				<h2
					id="tech-strip-title"
					className="text-balance text-3xl font-semibold tracking-[-0.035em] md:text-4xl"
				>
					{m.home_tech_title()}
				</h2>
				<Link
					to="/tecnologias"
					className="group inline-flex shrink-0 items-center gap-2 font-semibold"
				>
					{m.home_tech_link()}
					<ArrowRight
						size={18}
						className="transition group-hover:translate-x-1"
					/>
				</Link>
			</Reveal>
			<TechMarquee />
		</section>
	);
}
