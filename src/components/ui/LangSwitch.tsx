import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";
import { getLocale, locales, setLocale } from "#/paraglide/runtime";

export function LangSwitch({ className }: { className?: string }) {
	const current = getLocale();
	const langLabel = { pt: m.lang_pt(), en: m.lang_en() } as const;

	return (
		// biome-ignore lint/a11y/useSemanticElements: a labelled group of mutually exclusive locale buttons
		<div
			className={cn(
				"inline-flex rounded-full p-0.5 text-[11px] font-bold",
				className,
			)}
			role="group"
			aria-label={m.lang_aria()}
		>
			{locales.map((locale) => (
				<button
					key={locale}
					type="button"
					aria-pressed={locale === current}
					aria-label={langLabel[locale]}
					onClick={() => setLocale(locale)}
					className={cn(
						"cursor-pointer rounded-full px-2 py-1 transition",
						locale === current
							? "bg-ink/10 text-ink"
							: "text-muted hover:text-ink",
					)}
				>
					{locale.toUpperCase()}
				</button>
			))}
		</div>
	);
}
