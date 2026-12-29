import { techs } from "#/data/tech";
import { TechLogo } from "./TechLogo";

/** A slow, endless row of the logos we build with. Pauses under the pointer. */
export function TechMarquee() {
	const row = [...techs, ...techs];
	return (
		<div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
			<ul className="tech-marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
				{row.map((tech, i) => (
					<li
						// biome-ignore lint/suspicious/noArrayIndexKey: the list is doubled for the endless loop
						key={i}
						aria-hidden={i >= techs.length}
						className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold"
					>
						<TechLogo tech={tech} className="size-5 text-[10px]" />
						{tech.name}
					</li>
				))}
			</ul>
		</div>
	);
}
