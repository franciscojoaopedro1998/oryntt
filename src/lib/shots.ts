/**
 * Responsive sources for the product screenshots in /public/projects.
 * Each JPEG has WebP siblings (see the widths below); the JPEG stays as the
 * fallback and as the social image.
 */
export function webShot(src: string) {
	const base = src.replace(/\.jpg$/, "");
	return { src, srcSet: `${base}-640.webp 640w, ${base}-1280.webp 1280w` };
}

export function mobileShot(src: string) {
	const base = src.replace(/\.jpg$/, "");
	return { src, srcSet: `${base}-360.webp 360w, ${base}-720.webp 720w` };
}
