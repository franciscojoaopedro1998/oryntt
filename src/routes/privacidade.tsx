import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "#/components/layout/Footer";
import { Header } from "#/components/layout/Header";
import { PageHero } from "#/components/layout/PageHero";
import { Reveal } from "#/components/ui/Reveal";
import { privacyContent, privacyUpdated } from "#/data/privacy";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	organizationId,
	pageHead,
} from "#/lib/seo";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/privacidade")({
	head: () => {
		const content = privacyContent[getLocale()];
		return pageHead({
			path: "/privacidade",
			title: `${content.title} — ORYNTT`,
			description: content.description,
			jsonLd: [
				{
					"@type": "WebPage",
					"@id": `${absoluteUrl("/privacidade")}#page`,
					url: absoluteUrl("/privacidade"),
					name: content.title,
					description: content.description,
					dateModified: privacyUpdated,
					publisher: { "@id": organizationId },
				},
				breadcrumbJsonLd([
					[m.nav_home(), "/"],
					[content.title, "/privacidade"],
				]),
			],
		});
	},
	component: PrivacyPage,
});

function PrivacyPage() {
	const locale = getLocale();
	const content = privacyContent[locale];
	const updated = new Intl.DateTimeFormat(locale === "pt" ? "pt-AO" : "en", {
		dateStyle: "long",
		timeZone: "UTC",
	}).format(new Date(privacyUpdated));

	return (
		<>
			<Header />
			<main>
				<PageHero
					trail={[{ label: m.nav_home(), to: "/" }, { label: content.title }]}
					eyebrow={content.eyebrow}
					title={content.title}
					lead={content.lead}
				>
					<p className="text-sm text-muted">
						{content.updatedLabel}:{" "}
						<time dateTime={privacyUpdated} className="font-semibold text-ink">
							{updated}
						</time>
					</p>
				</PageHero>

				<div className="mx-auto grid max-w-6xl gap-12 px-4 pb-28 md:px-8 lg:grid-cols-[240px_1fr]">
					<nav
						aria-label={content.contentsLabel}
						className="lg:sticky lg:top-28 lg:self-start"
					>
						<p className="mb-4 text-sm font-semibold">
							{content.contentsLabel}
						</p>
						<ol className="space-y-2.5 border-l border-line text-sm text-muted">
							{content.sections.map((section) => (
								<li key={section.id}>
									<a
										href={`#${section.id}`}
										className="-ml-px block border-l border-transparent pl-4 transition hover:border-cyan hover:text-ink"
									>
										{section.title}
									</a>
								</li>
							))}
						</ol>
					</nav>

					<Reveal className="max-w-3xl space-y-14">
						{content.sections.map((section, i) => (
							<section
								key={section.id}
								id={section.id}
								aria-labelledby={`${section.id}-title`}
								className="scroll-mt-28 space-y-4"
							>
								<h2
									id={`${section.id}-title`}
									className="flex items-baseline gap-4 text-2xl font-semibold tracking-[-0.02em] md:text-3xl"
								>
									<span className="text-blade text-base font-semibold tabular-nums">
										{String(i + 1).padStart(2, "0")}
									</span>
									{section.title}
								</h2>
								{section.body.map((part) =>
									Array.isArray(part) ? (
										<ul key={part[0]} className="space-y-3">
											{part.map((item) => (
												<li
													key={item}
													className="relative pl-6 text-lg leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-[3px] before:w-3 before:rounded-full before:bg-[var(--or-cyan)]"
												>
													{item}
												</li>
											))}
										</ul>
									) : (
										<p
											key={part}
											className="text-lg leading-relaxed text-muted"
										>
											{part}
										</p>
									),
								)}
							</section>
						))}
					</Reveal>
				</div>
			</main>
			<Footer />
		</>
	);
}
