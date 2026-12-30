import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { GlassCard } from "#/components/liquid-glass/glass-card";
import { SectionTitle } from "#/components/ui/Eyebrow";
import { Reveal } from "#/components/ui/Reveal";
import {
	type ContactSubjectId,
	phoneDisplay,
	phoneHref,
	site,
	whatsappLink,
} from "#/data/site";
import { m } from "#/paraglide/messages";

interface ContactForm {
	name: string;
	email: string;
	subject: ContactSubjectId;
	message: string;
}

const initialForm: ContactForm = {
	name: "",
	email: "",
	subject: "project",
	message: "",
};

const subjectOptions: { id: ContactSubjectId; label: () => string }[] = [
	{ id: "project", label: () => m.contact_subject_project() },
	{ id: "partnership", label: () => m.contact_subject_partnership() },
	{ id: "investment", label: () => m.contact_subject_investment() },
	{ id: "career", label: () => m.contact_subject_career() },
	{ id: "press", label: () => m.contact_subject_press() },
	{ id: "other", label: () => m.contact_subject_other() },
];

const field =
	"w-full rounded-2xl border border-line-strong bg-bg/70 px-4 py-3 text-base text-ink transition placeholder:text-muted/70 focus:border-transparent focus:outline-2 focus:outline-cyan";

/** `titled={false}` on the Contact page, where the page header carries the h1. */
export function ContactSection({ titled = true }: { titled?: boolean }) {
	const [form, setForm] = useState<ContactForm>(initialForm);
	const [sent, setSent] = useState(false);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const subjectLabel =
			subjectOptions.find((option) => option.id === form.subject)?.label() ??
			"";
		const subject = encodeURIComponent(
			m.contact_mailto_subject({ subject: subjectLabel }),
		);
		const body = encodeURIComponent(
			m.contact_mailto_body({
				name: form.name,
				email: form.email,
				subject: subjectLabel,
				message: form.message,
			}),
		);
		window.umami?.track("contact-form", { subject: form.subject });
		window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
		setSent(true);
	};

	const channels = [
		{
			icon: Mail,
			label: site.email,
			href: `mailto:${site.email}`,
			external: false,
			event: "email",
		},
		{
			icon: Phone,
			label: phoneDisplay,
			href: phoneHref,
			external: false,
			event: "phone",
		},
		{
			icon: MessageCircle,
			label: m.contact_whatsapp_label(),
			href: whatsappLink,
			external: true,
			event: "whatsapp",
		},
	];

	return (
		<section
			id="contacto"
			aria-labelledby={titled ? "contacto-title" : undefined}
			aria-label={titled ? undefined : m.contact_form_title()}
			className={
				titled
					? "relative overflow-hidden border-t border-line"
					: "relative overflow-hidden"
			}
		>
			<div
				aria-hidden
				className="pointer-events-none absolute -left-40 top-20 -z-10 h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,var(--or-glow),transparent)]"
			/>
			<div
				className={
					titled
						? "mx-auto grid max-w-6xl gap-14 px-4 py-28 md:px-8 md:py-36 lg:grid-cols-2 lg:items-start"
						: "mx-auto grid max-w-6xl gap-14 px-4 pb-20 md:px-8 md:pb-28 lg:grid-cols-2 lg:items-start"
				}
			>
				<Reveal className="space-y-10">
					{titled && (
						<SectionTitle
							id="contacto-title"
							eyebrow={m.contact_eyebrow()}
							title={
								<>
									{m.contact_title_1()}{" "}
									<span className="text-accent-gradient">
										{m.contact_title_2()}
									</span>
								</>
							}
							text={m.contact_p()}
						/>
					)}

					<ul className="space-y-3">
						{channels.map(({ icon: Icon, label, href, external, event }) => (
							<li key={href}>
								<a
									href={href}
									data-umami-event={event}
									{...(external ? { target: "_blank", rel: "noreferrer" } : {})}
									className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-line-strong hover:bg-surface"
								>
									<span className="grid size-11 place-items-center rounded-xl bg-surface-raised text-accent-soft transition group-hover:bg-cyan group-hover:text-on-accent">
										<Icon size={18} aria-hidden />
									</span>
									<span className="text-lg font-semibold">{label}</span>
								</a>
							</li>
						))}
					</ul>

					<p className="flex items-center gap-3 text-muted">
						<MapPin size={17} aria-hidden className="text-accent-soft" />
						<span>
							<span className="text-ink">{site.location}</span> ·{" "}
							{m.global_ambition()}
						</span>
					</p>
				</Reveal>

				<Reveal delay={120}>
					<GlassCard tint={0.55} className="rounded-[32px] p-6 md:p-9">
						<form className="grid gap-5" onSubmit={handleSubmit}>
							<div className="flex items-center justify-between text-xl font-semibold">
								<span>{m.contact_form_title()}</span>
								<Send size={18} aria-hidden className="text-accent-soft" />
							</div>

							<label className="grid gap-2 text-sm font-semibold">
								{m.contact_label_name()}
								<input
									required
									autoComplete="name"
									value={form.name}
									onChange={(e) => setForm({ ...form, name: e.target.value })}
									placeholder={m.contact_placeholder_name()}
									className={field}
								/>
							</label>

							<label className="grid gap-2 text-sm font-semibold">
								{m.contact_label_email()}
								<input
									required
									type="email"
									autoComplete="email"
									value={form.email}
									onChange={(e) => setForm({ ...form, email: e.target.value })}
									placeholder={m.contact_placeholder_email()}
									className={field}
								/>
							</label>

							<fieldset className="grid gap-2">
								<legend className="mb-2 text-sm font-semibold">
									{m.contact_label_subject()}
								</legend>
								<div className="flex flex-wrap gap-2">
									{subjectOptions.map((option) => (
										<label
											key={option.id}
											className="cursor-pointer rounded-full border border-line-strong px-3.5 py-1.5 text-sm font-medium text-muted transition hover:text-ink has-checked:border-transparent has-checked:bg-cyan has-checked:text-on-accent has-focus-visible:outline-2 has-focus-visible:outline-cyan"
										>
											<input
												type="radio"
												name="subject"
												value={option.id}
												checked={form.subject === option.id}
												onChange={() =>
													setForm({ ...form, subject: option.id })
												}
												className="sr-only"
											/>
											{option.label()}
										</label>
									))}
								</div>
							</fieldset>

							<label className="grid gap-2 text-sm font-semibold">
								{m.contact_label_message()}
								<textarea
									required
									rows={4}
									value={form.message}
									onChange={(e) =>
										setForm({ ...form, message: e.target.value })
									}
									placeholder={m.contact_placeholder_message()}
									className={`${field} min-h-32 resize-y`}
								/>
							</label>

							<button
								type="submit"
								className="mt-1 inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-cyan px-6 font-semibold text-on-accent transition hover:bg-green"
							>
								{sent ? m.contact_submit_again() : m.contact_submit()}
								<Send size={16} aria-hidden />
							</button>

							<p className="text-sm text-muted">
								{m.contact_note()}{" "}
								<Link
									to="/privacidade"
									className="underline decoration-line-strong underline-offset-4 transition hover:text-ink"
								>
									{m.contact_privacy_link()}
								</Link>
							</p>
						</form>
					</GlassCard>
				</Reveal>
			</div>
		</section>
	);
}
