import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { initials, type TeamMember, team } from "#/data/team";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

/** LinkedIn / Instagram buttons for one person; renders nothing without links. */
export function TeamSocials({
	person,
	className = "",
}: {
	person: TeamMember;
	className?: string;
}) {
	const links = [
		{ href: person.linkedin, label: "LinkedIn", Icon: Linkedin },
		{ href: person.instagram, label: "Instagram", Icon: Instagram },
	].filter((link) => link.href);
	if (links.length === 0) return null;

	return (
		<div className={`flex gap-2 ${className}`}>
			{links.map(({ href, label, Icon }) => (
				<a
					key={label}
					href={href}
					target="_blank"
					rel="noreferrer"
					aria-label={`${person.name}, ${label}`}
					className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-ink"
				>
					<Icon size={16} />
				</a>
			))}
		</div>
	);
}

/** The person's photo, or their initials when there is none. */
export function TeamPhoto({
	person,
	className = "",
	initialsClassName = "",
	loading = "lazy",
}: {
	person: TeamMember;
	className?: string;
	/** Overrides for the initials fallback, e.g. a smaller text size. */
	initialsClassName?: string;
	loading?: "lazy" | "eager";
}) {
	return person.photo ? (
		<img
			src={person.photo}
			alt={person.name}
			loading={loading}
			className={`size-full object-cover ${className}`}
		/>
	) : (
		<span
			aria-hidden
			className={`bg-blade grid size-full place-items-center text-7xl font-semibold text-on-accent ${initialsClassName}`}
		>
			{initials(person.name)}
		</span>
	);
}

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
					<li key={person.slug}>
						<Reveal delay={(i % 3) * 80} className="h-full">
							<article className="group relative h-full overflow-hidden rounded-[28px] border border-line bg-surface transition hover:border-line-strong">
								<div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
									<TeamPhoto
										person={person}
										className="transition duration-700 group-hover:scale-[1.03]"
									/>
								</div>
								<div className="space-y-3 p-7">
									<div className="flex items-start justify-between gap-4">
										<div>
											<h3 className="text-xl font-semibold tracking-tight">
												{/* Stretched link: the whole card opens the profile. */}
												<Link
													to="/equipa/$slug"
													params={{ slug: person.slug }}
													className="after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
												>
													{person.name}
												</Link>
											</h3>
											<p className="text-sm font-semibold text-accent-soft">
												{person.role[locale]}
											</p>
										</div>
										<TeamSocials person={person} className="relative z-10" />
									</div>
									<p className="leading-relaxed text-muted">
										{person.bio[locale]}
									</p>
									<span className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold">
										{m.team_profile_link()}
										<ArrowUpRight
											size={16}
											aria-hidden
											className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
										/>
									</span>
								</div>
							</article>
						</Reveal>
					</li>
				))}
			</ul>
		</section>
	);
}
