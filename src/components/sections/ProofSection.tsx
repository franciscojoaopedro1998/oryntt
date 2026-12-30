import { Quote } from "lucide-react";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import { clients, testimonials } from "#/data/proof";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

/** Client logos and testimonials. Renders nothing until there is real proof. */
export function ProofSection() {
	const locale = getLocale();
	if (clients.length === 0 && testimonials.length === 0) return null;

	return (
		<section
			aria-labelledby="proof-title"
			className="mx-auto max-w-6xl space-y-14 px-4 py-24 md:px-8 md:py-28"
		>
			<Reveal>
				<SectionTitle
					id="proof-title"
					eyebrow={m.proof_eyebrow()}
					title={m.proof_title()}
				/>
			</Reveal>

			{clients.length > 0 && (
				<Reveal>
					<ul
						aria-label={m.proof_clients_label()}
						className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-5"
					>
						{clients.map((client) => {
							const logo = (
								<img
									src={client.logo}
									alt={client.name}
									loading="lazy"
									className="h-8 w-auto max-w-[140px] object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0 dark:invert"
								/>
							);
							return (
								<li key={client.name} className="bg-bg">
									{client.href ? (
										<a
											href={client.href}
											target="_blank"
											rel="noreferrer"
											className="group grid h-24 place-items-center p-6"
										>
											{logo}
										</a>
									) : (
										<span className="group grid h-24 place-items-center p-6">
											{logo}
										</span>
									)}
								</li>
							);
						})}
					</ul>
				</Reveal>
			)}

			{testimonials.length > 0 && (
				<ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
					{testimonials.map((t, i) => (
						<li key={t.name}>
							<Reveal delay={(i % 3) * 80} className="h-full">
								<figure className="flex h-full flex-col gap-6 rounded-[28px] border border-line bg-surface p-7">
									<Quote size={28} aria-hidden className="text-accent-soft" />
									<blockquote className="flex-1 text-pretty text-lg leading-relaxed">
										{t.quote[locale]}
									</blockquote>
									<figcaption className="flex items-center gap-3 border-t border-line pt-5">
										{t.photo ? (
											<img
												src={t.photo}
												alt=""
												loading="lazy"
												className="size-11 rounded-full object-cover"
											/>
										) : (
											<span
												aria-hidden
												className="bg-blade grid size-11 place-items-center rounded-full font-semibold text-on-accent"
											>
												{t.name.charAt(0)}
											</span>
										)}
										<span>
											<span className="block font-semibold">{t.name}</span>
											<span className="block text-sm text-muted">
												{t.role[locale]}, {t.company}
											</span>
										</span>
									</figcaption>
								</figure>
							</Reveal>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}
