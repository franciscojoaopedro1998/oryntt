import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "#/components/brand/Brand";
import { GlassButton } from "#/components/liquid-glass/glass-button";
import { GlassCard } from "#/components/liquid-glass/glass-card";
import { LangSwitch } from "#/components/ui/LangSwitch";
import { ThemeToggle } from "#/components/ui/ThemeToggle";
import { useHomeHref } from "#/lib/home-href";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";
import { localizeHref } from "#/paraglide/runtime";

/** A glass pill floating over the page; without WebGL2 it falls back to CSS frosted glass. */
export function Header() {
	const [open, setOpen] = useState(false);
	const [compact, setCompact] = useState(false);
	const homeHref = useHomeHref();

	useEffect(() => {
		const onScroll = () => setCompact(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const links = [
		{ href: homeHref("produtos"), label: m.nav_products() },
		{ href: homeHref("sobre"), label: m.nav_about() },
		{ href: homeHref("principios"), label: m.nav_principles() },
		{ href: localizeHref("/porque-oryntt"), label: m.footer_why_link() },
	];

	return (
		<header
			className={cn(
				"sticky top-0 z-40 px-3 transition-all md:px-6",
				compact ? "pt-2" : "pt-3",
			)}
		>
			<GlassCard
				className={cn(
					"relative mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full pl-5 pr-2 transition-all md:pl-6",
					compact ? "h-12" : "h-14",
				)}
			>
				<Brand />

				<nav
					className="hidden items-center gap-7 text-sm text-muted lg:flex"
					aria-label={m.nav_aria_primary()}
				>
					{links.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="transition hover:text-ink"
						>
							{link.label}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-1">
					<LangSwitch className="hidden sm:inline-flex" />
					<ThemeToggle />
					{/* The glass button sets its own display, so the wrapper hides it on phones. */}
					<span className="ml-1 hidden sm:inline-flex">
						<GlassButton
							asChild
							material="tinted"
							size="sm"
							pull={false}
							icon={<ArrowUpRight aria-hidden />}
							className="bg-cyan text-on-accent"
						>
							<a href={homeHref("contacto")}>{m.nav_cta()}</a>
						</GlassButton>
					</span>
					<button
						type="button"
						onClick={() => setOpen((v) => !v)}
						aria-expanded={open}
						aria-controls="mobile-menu"
						aria-label={open ? m.nav_aria_menu_close() : m.nav_aria_menu_open()}
						className="grid size-9 cursor-pointer place-items-center rounded-full text-muted transition hover:text-ink lg:hidden"
					>
						{open ? <X size={18} /> : <Menu size={18} />}
					</button>
				</div>
			</GlassCard>

			{open && (
				<GlassCard
					id="mobile-menu"
					className="mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden"
				>
					<nav className="flex flex-col" aria-label={m.nav_aria_primary()}>
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setOpen(false)}
								className="rounded-2xl px-4 py-3 text-base font-medium transition hover:bg-ink/5"
							>
								{link.label}
							</a>
						))}
						<a
							href={homeHref("contacto")}
							onClick={() => setOpen(false)}
							className="mt-2 rounded-2xl bg-cyan px-4 py-3 text-center text-base font-semibold text-on-accent"
						>
							{m.nav_cta()}
						</a>
						<LangSwitch className="mt-3 self-center sm:hidden" />
					</nav>
				</GlassCard>
			)}
		</header>
	);
}
