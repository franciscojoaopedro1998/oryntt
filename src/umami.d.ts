/** The Umami tracker, present only when analytics is configured. */
interface Window {
	umami?: {
		track: (event: string, data?: Record<string, string | number>) => void;
	};
}
