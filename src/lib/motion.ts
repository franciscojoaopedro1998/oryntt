import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// One registration for the whole site (all of GSAP is free since 3.13, SplitText included).
if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

gsap.defaults({ ease: "expo.out", duration: 1.1 });

/** Animate only for people who did not ask to reduce motion. Without it the page sits in its final state. */
export const MOTION = "(prefers-reduced-motion: no-preference)";

/**
 * SplitText that keeps gradient text: `background-clip: text` does not reach
 * the children SplitText creates (each has its own transform), so the class is
 * copied onto every word.
 */
export function split(target: string | Element, vars: SplitText.Vars) {
	const s = new SplitText(target, vars);
	for (const el of [...s.words, ...s.chars]) {
		const host = el.closest(".text-blade, .text-accent-gradient");
		if (host && host !== el) {
			for (const cls of ["text-blade", "text-accent-gradient"]) {
				if (host.classList.contains(cls)) el.classList.add(cls);
			}
			(el as HTMLElement).style.paddingBottom = "0.08em";
		}
	}
	return s;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
