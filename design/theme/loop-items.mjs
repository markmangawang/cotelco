import { ARROW_RIGHT } from "../lib/icons.mjs";
import { LINKS } from "../links.mjs";
import { box, el, flex, fromPost, grid, icon, layout, link } from "../lib/nodes.mjs";

const loopItem = (slug, title, children) => ({
	title,
	slug,
	part_type: "loop_item",
	on: [],
	layout: layout(slug, children),
});

/** Date, content and arrow: the columns of both structured lists. */
const ROW = { columns: 3, columnTracks: ["8rem", "1fr", "1rem"], columnsMobile: 1, columnTracksMobile: ["1fr"] };

/**
 * One news story: archives, related posts and the lead story, which also shows the excerpt.
 * Site code puts the post's category in the link marked `data-post-category`: see
 * src/utils/article-html.ts.
 */
export const newsCard = () =>
	loopItem("news-card", "Loop item: News card", [
		flex("news_card", [
			box("news_card-media", [el("post-image", "news_card-image", { decorative: true, width: 1000 })]),
			flex("news_card-content", [
				el("post-title", "news_card-title", { level: 3, linkToPost: true }),
				el("post-excerpt", "news_card-excerpt"),
				flex("news_card-meta", [
					link("Category", LINKS.news, "", { attributes: [{ name: "data-post-category", value: "" }] }),
					el("post-date", "text-style-label text-color-secondary", { format: "medium" }),
				]),
			]),
		]),
	]);

/** One power advisory: when it was posted, what and where. */
export const advisoryRow = () =>
	loopItem("advisory-row", "Loop item: Advisory row", [
		grid("advisory_item", ROW, [
			el("post-date", "text-style-body-01 text-color-secondary", { format: "medium" }),
			flex("advisory_content", [
				el("post-title", "heading-style-03", { level: 2 }),
				el("post-excerpt", "text-style-body-01 text-color-secondary"),
			]),
			icon(ARROW_RIGHT, "", { hiddenOn: ["mobile"] }),
		], { bind: { href: fromPost("permalink") } }),
	]);

/** One bid notice. The whole row links to its own page, /bids/x. */
export const bidRow = () =>
	loopItem("bid-row", "Loop item: Bid row", [
		grid("bids_item", ROW, [
			el("post-date", "text-style-body-01 text-color-inverse-muted", { format: "medium" }),
			el("post-title", "heading-style-03", { level: 3 }),
			icon(ARROW_RIGHT, "", { hiddenOn: ["mobile"] }),
		], { bind: { href: fromPost("permalink") } }),
	]);
