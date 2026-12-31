import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { Breadcrumbs } from "#/components/layout/PageHero";
import { CtaBand } from "#/components/sections/CtaBand";
import { TeamPhoto, TeamSocials } from "#/components/sections/TeamSection";
import { Eyebrow } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { site } from "#/data/site";
import { getTeamMember, team } from "#/data/team";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/equipa/$slug")({
	loader: ({ params }) => {
		if (!getTeamMember(params.slug)) throw notFound();
	},
	head: ({ params }) => {
		const person = getTeamMember(params.slug);
		if (!person) return {};
		const locale = getLocale();
		const path = `/equipa/${person.slug}`;
		return pageHead({
			path,
			title: m.meta_team_member_title({
				name: person.name,
				role: person.role[locale],
			}),
			description: person.bio[locale],
			...(person.photo && {
				image: {
					url: `${site.url}${person.photo}`,
					width: String(person.photoSize ?? 600),
					height: String(person.photoSize ?? 600),
					alt: person.name,
				},
			}),
			jsonLd: [
				{
					"@type": "ProfilePage",
					"@id": `${absoluteUrl(path)}#page`,
					url: absoluteUrl(path),
					mainEntity: {
						"@type": "Person",
						name: person.name,
						jobTitle: person.role[locale],
						description: person.bio[locale],
						...(person.photo && { image: `${site.url}${person.photo}` }),
						worksFor: { "@id": organizationId },
						sameAs: [person.linkedin, person.instagram].filter(Boolean),
					},
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[m.nav_about(), "/sobre"],
					[person.name, path],
				]),
			],
		});
	},
	component: TeamMemberPage,
});

function TeamMemberPage() {
	const { slug } = Route.useParams();
	const locale = getLocale();
	const person = getTeamMember(slug);
	if (!person) return null;

	const paragraphs = person.about?.[locale] ?? [person.bio[locale]];
	const others = team.filter((p) => p.slug !== slug);

	return (
		<>
			<Header />
			<main>
				<section className="relative overflow-hidden pb-24 pt-14 md:pt-20">
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 -z-10"
					>
						<div className="bg-grid absolute inset-0" />
					</div>
					<Reveal className="mx-auto max-w-6xl space-y-12 px-4 md:px-8">
						<Breadcrumbs
							trail={[
								{ label: m.nav_home(), to: "/" },
								{ label: m.nav_about(), to: "/sobre" },
								{ label: person.name },
							]}
						/>
						<div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start lg:gap-16">
							<div className="aspect-square overflow-hidden rounded-[32px] border border-line bg-surface-raised">
								<TeamPhoto person={person} loading="eager" />
							</div>
							<div className="space-y-8">
								<div className="space-y-4">
									<Eyebrow>{m.team_eyebrow()}</Eyebrow>
									<h1 className="text-balance text-[clamp(2.4rem,5.6vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
										{person.name}
									</h1>
									<p className="text-lg font-semibold text-accent-soft">
										{person.role[locale]}
									</p>
									{person.location && (
										<p className="flex items-center gap-1.5 text-sm text-muted">
											<MapPin size={15} aria-hidden />
											{person.location}
										</p>
									)}
								</div>
								<div className="max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-muted">
									{paragraphs.map((text) => (
										<p key={text}>{text}</p>
									))}
								</div>
								<div className="flex flex-wrap items-center gap-5">
									<TeamSocials person={person} />
									<Link
										to="/sobre"
										hash="team-title"
										className="group inline-flex items-center gap-2 text-sm font-semibold"
									>
										<ArrowLeft
											size={16}
											aria-hidden
											className="transition group-hover:-translate-x-1"
										/>
										{m.team_profile_back()}
									</Link>
								</div>
							</div>
						</div>
					</Reveal>
				</section>

				{others.length > 0 && (
					<section
						aria-labelledby="other-people"
						className="mx-auto max-w-6xl space-y-8 px-4 pb-24 md:px-8"
					>
						<h2
							id="other-people"
							className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl"
						>
							{m.team_profile_more()}
						</h2>
						<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{others.map((p) => (
								<li key={p.slug}>
									<Link
										to="/equipa/$slug"
										params={{ slug: p.slug }}
										className="group flex items-center gap-4 rounded-3xl border border-line p-4 transition hover:border-line-strong hover:bg-surface"
									>
										<span className="size-14 shrink-0 overflow-hidden rounded-2xl bg-surface-raised">
											<TeamPhoto person={p} initialsClassName="text-lg" />
										</span>
										<span className="space-y-0.5">
											<span className="block font-semibold">{p.name}</span>
											<span className="block text-sm text-muted">
												{p.role[locale]}
											</span>
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				)}

				<CtaBand />
			</main>
			<Footer />
		</>
	);
}
