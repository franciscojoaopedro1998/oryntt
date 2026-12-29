import { createFileRoute } from "@tanstack/react-router";

/** The standard name is llms.txt; send the singular to it. */
export const Route = createFileRoute("/llm.txt")({
	server: {
		handlers: {
			GET: () =>
				new Response(null, {
					status: 301,
					headers: { Location: "/llms.txt" },
				}),
		},
	},
});
