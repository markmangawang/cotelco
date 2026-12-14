/** Stops a sixth post from going live as featured. The News & Events page has room for five. */
import { definePlugin } from "emdash";

const LIMIT = 5;
/** EmDash shows a reason of 500 characters at most. */
const shorten = (title: string) => (title.length > 70 ? `${title.slice(0, 69).trimEnd()}…` : title);

export const createPlugin = () =>
	definePlugin({
		id: "featured-limit",
		version: "1.0.0",
		capabilities: ["content:read", "hooks.content-policy:register"],
		hooks: {
			"content:beforePublish": async ({ collection, content }, ctx) => {
				const data = content.data as Record<string, unknown> | undefined;
				if (collection !== "posts" || !data?.featured || !ctx.content) return;
				const { items } = await ctx.content.list("posts", {
					where: { status: "published", fieldFilters: { featured: true } },
					limit: LIMIT + 1,
				});
				const others = items.filter(({ id }) => id !== content.id);
				if (others.length < LIMIT) return;
				const titles = others.map(({ data }) => `“${shorten(String(data.title))}”`).join(", ");
				return {
					cancel: true,
					reason: `Only ${LIMIT} posts can be featured. Turn off Featured on one of these first: ${titles}`,
				};
			},
		},
	});
