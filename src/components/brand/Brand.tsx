import { Link } from "@tanstack/react-router";
import { BrandMark } from "#/components/brand/BrandMark";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";

/** The cut O followed by the wordmark, as in the logo. Links home. */
export function Brand({ className }: { className?: string }) {
	return (
		<Link
			to="/"
			className={cn("inline-flex items-center gap-px text-ink", className)}
		>
			<BrandMark className="size-[19px]" />
			<span aria-hidden className="font-wordmark text-[19px] leading-none">
				RYNTT
			</span>
			<span className="sr-only">{m.nav_aria_brand()}</span>
		</Link>
	);
}
