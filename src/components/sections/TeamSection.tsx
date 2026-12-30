import { Linkedin } from "lucide-react";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { team } from "#/data/team";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

/** The people behind ORYNTT. Renders nothing while the team list is empty. */
export function TeamSection() {
	const locale = getLocale();
	if (team.length === 0) return null;

	return (
		<section
			aria-labelledby="team-title"
			className="mx-auto max-w-6xl space-y-14 px-4 py-24 md:px-8 md:py-28"
		>
			<Reveal>
				<SectionTitle
					id="team-title"
					eyebrow={m.team_eyebrow()}
					title={m.team_title()}
					text={m.team_text()}
				/>
			</Reveal>
			<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{team.map((person, i) => (
					<li key={person.name}>
						<Reveal delay={(i % 3) * 80} className="h-full">
							<article className="group h-full overflow-hidden rounded-[28px] border border-line bg-surface">
								<div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
									{person.photo ? (
										<img
											src={person.photo}
											alt={person.name}
											loading="lazy"
											className="size-full object-cover transition duration-700 group-hover:scale-[1.03]"
										/>
									) : (
										<span
											aria-hidden
											className="bg-blade grid size-full place-items-center text-7xl font-semibold text-on-accent"
										>
											{person.name
												.split(" ")
												.map((part) => part.charAt(0))
												.slice(0, 2)
												.join("")}
										</span>
									)}
								</div>
								<div className="space-y-3 p-7">
									<div className="flex items-start justify-between gap-4">
										<div>
											<h3 className="text-xl font-semibold tracking-tight">
												{person.name}
											</h3>
											<p className="text-sm font-semibold text-accent-soft">
												{person.role[locale]}
											</p>
										</div>
										{person.linkedin && (
											<a
												href={person.linkedin}
												target="_blank"
												rel="noreferrer"
												aria-label={`${person.name}, LinkedIn`}
												className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-ink"
											>
												<Linkedin size={16} />
											</a>
										)}
									</div>
									<p className="leading-relaxed text-muted">
										{person.bio[locale]}
									</p>
								</div>
							</article>
						</Reveal>
					</li>
				))}
			</ul>
		</section>
	);
}
