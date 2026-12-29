import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "#/lib/utils";

/**
 * A quiet entrance (rises 16px and fades in) when the block reaches the screen.
 * Shows at once without IntersectionObserver; with reduced motion the CSS skips it.
 */
export function Reveal({
	children,
	className,
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (typeof IntersectionObserver === "undefined") {
			setShown(true);
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					setShown(true);
					io.disconnect();
				}
			},
			{ rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			data-in={shown}
			className={cn("reveal", className)}
			style={delay ? { transitionDelay: `${delay}ms` } : undefined}
		>
			{children}
		</div>
	);
}
