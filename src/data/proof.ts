/**
 * Social proof. Both lists start empty and their sections stay hidden until
 * there is something real to show: add a client or a testimonial here and it
 * appears on the home page and on /servicos.
 */

export interface Client {
	name: string;
	/** Logo in /public/clients, ideally a single-colour SVG. */
	logo: string;
	href?: string;
}

export interface Testimonial {
	quote: { pt: string; en: string };
	name: string;
	role: { pt: string; en: string };
	company: string;
	/** Square photo in /public/people, optional. */
	photo?: string;
}

export const clients: Client[] = [];

export const testimonials: Testimonial[] = [];
