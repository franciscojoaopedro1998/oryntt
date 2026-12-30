import { ArrowUp } from "lucide-react";
import { cn } from "#/lib/utils";
import { m } from "#/paraglide/messages";

/** Takes the reader back to the top of the page, then to the skip target. */
export function BackToTop({ className }: { className?: string }) {
	function toTop() {
		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
		// Move keyboard focus with the view, without scrolling twice.
		document.querySelector<HTMLElement>("header a")?.focus({
			preventScroll: true,
		});
	}

	return (
		<button
			type="button"
			onClick={toTop}
			className={cn(
				"group inline-flex items-center gap-3 rounded-full border border-line py-1.5 pl-4 pr-1.5 text-sm font-semibold text-ink transition hover:border-line-strong hover:bg-surface",
				className,
			)}
		>
			{m.footer_back_to_top()}
			<span className="bg-blade grid size-8 place-items-center rounded-full text-on-accent transition group-hover:-translate-y-0.5">
				<ArrowUp size={16} strokeWidth={2.5} aria-hidden />
			</span>
		</button>
	);
}
