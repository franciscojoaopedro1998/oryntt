import type { Tech } from "#/data/tech";
import { cn } from "#/lib/utils";

/** Relative luminance of a #rrggbb colour (0 black, 1 white). */
function luminance(hex: string) {
	const n = Number.parseInt(hex.replace("#", ""), 16);
	const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
		const c = v / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * The brand's own colour, unless it is (near) black or white: then the text
 * colour, so the logo reads in both themes.
 */
function brandColor(hex: string) {
	const l = luminance(hex);
	return l < 0.07 || l > 0.85 ? "currentColor" : hex;
}

/** A technology's logo (Simple Icons, CC0), or a monogram for brands it lacks. Decorative: always shown beside the name. */
export function TechLogo({
	tech,
	className,
	mono = false,
}: {
	tech: Tech;
	className?: string;
	/** Draw in the text colour instead of the brand colour. */
	mono?: boolean;
}) {
	if (tech.icon) {
		return (
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className={cn("size-6 shrink-0", className)}
				fill={mono ? "currentColor" : brandColor(`#${tech.icon.hex}`)}
			>
				<path d={tech.icon.path} />
			</svg>
		);
	}
	return (
		<span
			aria-hidden
			className={cn(
				"grid size-6 shrink-0 place-items-center rounded-[28%] text-[0.42em] font-extrabold leading-none tracking-tight text-white",
				className,
			)}
			style={{ background: mono ? "currentColor" : tech.color }}
		>
			<span className={mono ? "text-bg" : undefined}>{tech.mono}</span>
		</span>
	);
}
