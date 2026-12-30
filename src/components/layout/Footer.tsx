import { Link } from "@tanstack/react-router";
import { BrandMark } from "#/components/brand/BrandMark";
import { BackToTop } from "#/components/ui/BackToTop";
import { getServices } from "#/data/services";
import {
	phoneDisplay,
	phoneHref,
	site,
	socials,
	whatsappLink,
} from "#/data/site";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

function FooterCol({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<nav aria-label={title} className="space-y-4">
			<p className="text-sm font-semibold">{title}</p>
			<ul className="space-y-2.5 text-sm text-muted">{children}</ul>
		</nav>
	);
}

const linkCls = "transition hover:text-ink";

export function Footer() {
	const year = new Date().getFullYear();
	const explore = [
		{ to: "/", label: m.nav_home() },
		{ to: "/produtos", label: m.nav_products() },
		{ to: "/servicos", label: m.nav_services() },
		{ to: "/tecnologias", label: m.nav_tech() },
	] as const;
	const company = [
		{ to: "/sobre", label: m.footer_about_link() },
		{ to: "/porque-oryntt", label: m.footer_why_link() },
		{ to: "/contacto", label: m.nav_contact() },
	] as const;
	const services = getServices(getLocale());

	return (
		<footer className="relative overflow-hidden border-t border-line bg-surface/40">
			<div className="mx-auto max-w-6xl space-y-16 px-4 pb-10 pt-20 md:px-8">
				<div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr_1.3fr]">
					<div className="col-span-2 space-y-5 md:col-span-4 lg:col-span-1">
						<p className="inline-flex items-center gap-px">
							<BrandMark className="size-6" />
							<span className="font-wordmark text-2xl leading-none">RYNTT</span>
						</p>
						<p className="max-w-xs text-sm leading-relaxed text-muted">
							{m.hero_lead()}
						</p>
						<div className="flex gap-2">
							{socials.map(({ label, href, icon: Icon }) => (
								<a
									key={label}
									href={href}
									aria-label={label}
									target="_blank"
									rel="noreferrer"
									className="grid size-9 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-ink"
								>
									<Icon size={16} />
								</a>
							))}
						</div>
					</div>

					<FooterCol title={m.footer_label_explore()}>
						{explore.map((link) => (
							<li key={link.to}>
								<Link to={link.to} className={linkCls}>
									{link.label}
								</Link>
							</li>
						))}
					</FooterCol>

					<FooterCol title={m.footer_label_company()}>
						{company.map((link) => (
							<li key={link.to}>
								<Link to={link.to} className={linkCls}>
									{link.label}
								</Link>
							</li>
						))}
					</FooterCol>

					<FooterCol title={m.footer_label_services()}>
						{services.map((sv) => (
							<li key={sv.slug}>
								<Link
									to="/servicos/$slug"
									params={{ slug: sv.slug }}
									className={linkCls}
								>
									{sv.name}
								</Link>
							</li>
						))}
					</FooterCol>

					<FooterCol title={m.footer_label_contact()}>
						<li>
							<a href={`mailto:${site.email}`} className={linkCls}>
								{site.email}
							</a>
						</li>
						<li>
							<a href={`mailto:${site.supportEmail}`} className={linkCls}>
								{site.supportEmail}
							</a>
						</li>
						<li>
							<a href={phoneHref} className={linkCls}>
								{phoneDisplay}
							</a>
						</li>
						<li>
							<a
								href={whatsappLink}
								target="_blank"
								rel="noreferrer"
								className={linkCls}
							>
								{m.contact_whatsapp_label()}
							</a>
						</li>
						<li>{site.location}</li>
					</FooterCol>
				</div>

				{/* The page closes on the brand, set across the full width. */}
				<div
					role="img"
					aria-label={`${site.fullName}. ${site.tagline}`}
					className="select-none border-t border-line pt-12"
				>
					<p
						aria-hidden
						className="font-wordmark flex items-center text-[clamp(3rem,13.5vw,11.5rem)] leading-[0.8] text-ink/90"
					>
						<BrandMark className="size-[0.78em]" />
						<span>RYNTT</span>
					</p>
					<div
						aria-hidden
						className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
					>
						<span className="bg-blade h-[3px] w-14 rounded-full" />
						<span className="text-sm tracking-wide text-muted">
							{site.tagline}
						</span>
					</div>
				</div>

				<div className="flex flex-col-reverse gap-6 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
					<div className="flex flex-wrap items-center gap-x-5 gap-y-2">
						<span>
							© {year} {site.fullName}. {m.footer_rights()}
						</span>
						<Link to="/privacidade" className={linkCls}>
							{m.footer_privacy_link()}
						</Link>
					</div>
					<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
						<span>{m.hero_note()}</span>
						<BackToTop />
					</div>
				</div>
			</div>
		</footer>
	);
}
