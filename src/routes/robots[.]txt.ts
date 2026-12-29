import { createFileRoute } from "@tanstack/react-router";
import { site } from "#/data/site";

export const Route = createFileRoute("/robots.txt")({
	server: {
		handlers: {
			GET: () =>
				new Response(
					`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n\n# Site map for language models: ${site.url}/llms.txt\n`,
					{
						headers: {
							"Content-Type": "text/plain; charset=utf-8",
							"Cache-Control": "public, max-age=3600",
						},
					},
				),
		},
	},
});
