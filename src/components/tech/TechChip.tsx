import { techById } from "#/data/tech";
import { cn } from "#/lib/utils";
import { getLocale } from "#/paraglide/runtime";
import { TechLogo } from "./TechLogo";

/** Logo and name in a pill; focus or hover shows what we use it for. */
export function TechChip({
	id,
	className,
}: {
	id: string;
	className?: string;
}) {
	const tech = techById(id);
	if (!tech) return null;
	const use = tech.use[getLocale()];
	return (
		<span
			// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users reach the tooltip
			tabIndex={0}
			className={cn(
				"group/chip relative inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium outline-none transition hover:border-line-strong focus-visible:border-cyan",
				className,
			)}
		>
			<TechLogo tech={tech} className="size-4 text-[11px]" />
			{tech.name}
			<span
				role="tooltip"
				className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-20 w-max max-w-56 -translate-x-1/2 translate-y-1 rounded-xl bg-ink px-3 py-2 text-xs font-medium text-bg opacity-0 shadow-xl transition group-hover/chip:translate-y-0 group-hover/chip:opacity-100 group-focus-visible/chip:translate-y-0 group-focus-visible/chip:opacity-100"
			>
				{use}
			</span>
		</span>
	);
}
