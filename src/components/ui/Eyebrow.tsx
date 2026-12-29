import type { ReactNode } from "react";
import { cn } from "#/lib/utils";

/** Small label over a title, led by the short blade bar from the logo. */
export function Eyebrow({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<p
			className={cn(
				"inline-flex items-center gap-2.5 text-sm font-semibold text-accent-soft",
				className,
			)}
		>
			<span aria-hidden className="bg-blade h-[3px] w-6 rounded-full" />
			{children}
		</p>
	);
}

/** Section title: eyebrow, a large calm heading and supporting text. */
export function SectionTitle({
	eyebrow,
	title,
	id,
	text,
	align = "left",
}: {
	eyebrow: string;
	title: ReactNode;
	id: string;
	text?: string;
	align?: "center" | "left";
}) {
	return (
		<div
			className={
				align === "center"
					? "mx-auto max-w-2xl space-y-5 text-center"
					: "max-w-2xl space-y-5"
			}
		>
			<Eyebrow>{eyebrow}</Eyebrow>
			<h2
				id={id}
				className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-[3.4rem]"
			>
				{title}
			</h2>
			{text && (
				<p className="text-pretty text-lg leading-relaxed text-muted">{text}</p>
			)}
		</div>
	);
}
