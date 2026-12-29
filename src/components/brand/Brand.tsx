import { BrandMark } from "#/components/brand/BrandMark";
import { useHomeHref } from "#/lib/home-href";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";

/** The cut O followed by the wordmark, as in the logo. */
export function Brand({ className }: { className?: string }) {
	const homeHref = useHomeHref();
	return (
		<a
			className={cn("inline-flex items-center gap-px text-ink", className)}
			href={homeHref("inicio")}
			aria-label={m.nav_aria_brand()}
		>
			<BrandMark className="size-[19px]" />
			<span className="font-wordmark text-[19px] leading-none">RYNTT</span>
		</a>
	);
}
