// Server entry: intercept every request with the Paraglide locale middleware.
//
// TanStack Router handles URL localization itself (see `rewrite` in
// `src/router.tsx`), so we pass the ORIGINAL request — the middleware is still
// responsible for locale detection, redirects and the SSR AsyncLocalStorage
// context that powers `getLocale()` while rendering.
//
// Ref.: https://paraglidejs.com/tanstack-start

import handler from "@tanstack/react-start/server-entry";
import { site } from "#/data/site";
import { paraglideMiddleware } from "#/paraglide/server";

const canonical = new URL(site.url);
/** The bare domain (oryntt.xyz) when the canonical host is www.oryntt.xyz. */
const apexHost = canonical.hostname.replace(/^www\./, "");
const isLocal = (host: string) =>
	host === "localhost" || host === "127.0.0.1" || host.endsWith(".local");

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);
		const host = url.hostname;

		// One host for Google: oryntt.xyz -> https://www.oryntt.xyz (301).
		if (host === apexHost && host !== canonical.hostname) {
			return Response.redirect(
				`${canonical.origin}${url.pathname}${url.search}`,
				301,
			);
		}

		const response = await paraglideMiddleware(request, () =>
			handler.fetch(request),
		);

		// Preview deployments (e.g. *.vercel.app) must not compete with the real
		// domain in search results.
		if (host !== canonical.hostname && !isLocal(host)) {
			const headers = new Headers(response.headers);
			headers.set("X-Robots-Tag", "noindex, nofollow");
			return new Response(response.body, {
				status: response.status,
				statusText: response.statusText,
				headers,
			});
		}

		return response;
	},
};
