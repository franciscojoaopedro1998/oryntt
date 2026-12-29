import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { m } from "#/paraglide/messages";

const THEME_KEY = "oryntt-theme";
type Theme = "light" | "dark";

function currentTheme(): Theme {
	return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Light/dark switch. Before a choice the site follows the system. */
export function ThemeToggle() {
	// The pre-rendered HTML starts dark; in the browser read the real theme on mount.
	const [theme, setTheme] = useState<Theme>("dark");
	useEffect(() => setTheme(currentTheme()), []);

	const toggle = () => {
		const next: Theme = currentTheme() === "light" ? "dark" : "light";
		document.documentElement.dataset.theme = next;
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute("content", next === "light" ? "#f8fbfc" : "#050d15");
		try {
			localStorage.setItem(THEME_KEY, next);
		} catch {
			// storage unavailable: the attribute still applies for this visit
		}
		setTheme(next);
	};

	return (
		<button
			type="button"
			onClick={toggle}
			className="grid size-9 cursor-pointer place-items-center rounded-full text-muted transition hover:text-ink"
			aria-label={m.theme_toggle()}
			title={m.theme_toggle()}
		>
			{theme === "light" ? (
				<Moon size={16} aria-hidden />
			) : (
				<Sun size={16} aria-hidden />
			)}
		</button>
	);
}
