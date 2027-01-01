/** /bids: every notice in the `bids` collection, newest first: 15, and more as you scroll (more-bids.ts). */
import { DELIVERY } from "../content/delivery.mjs";
import { LINKS } from "../links.mjs";
import { YELLOW_FADE, box, el, flex, heading, layout, section, sp, split, text } from "../lib/nodes.mjs";
import { column, related } from "../lib/service-page.mjs";

const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });

/** The notices are for "supply and delivery": trucks bring the goods in, on a road that becomes the list. */
export const bidsHero = () => {
	const words = section("header", [
		flex("", [
			heading(1, "Bids", "text-style-label", { style: { motion: intro() } }),
			text("Bids, awards and notices to proceed.", "", {
				style: { fontSize: { var: "fluid-display-01", from: "fontSize" }, fontWeight: 300, lineHeight: 1.15, motion: intro(120) },
			}),
			text("What COTELCO is buying, and who was chosen to supply it.", "text-style-lead", { style: { motion: intro(240) } }),
		], { style: column("06", { paddingTop: sp("10"), paddingBottom: sp("07") }) }),
	], { padding: null, extra: { style: { gradient: YELLOW_FADE } } });
	return { ...words, children: [...words.children, box("", [
		el("svg", "", { markup: DELIVERY, decorative: true, size: 1440 }, undefined, { style: { width: { value: 100, unit: "%" } } }),
	], { editorLabel: "Delivery (drawing)", attributes: [{ name: "data-delivery", value: "" }] })] };
};

export const bidsPage = (ctx) => ({
	title: "Bids",
	slug: "bids",
	layout: layout("bids", [
		bidsHero(),
		section("bids", [
			split("Newest first", [
				text("Select a notice to read its document.", "text-color-inverse-muted"),
			], [
				box("", [
					// shortcut: 50 is EmVB's most for one loop, add a page per year before the 51st bid
					el("loop", "", { collection: "bids", limit: 50, partId: ctx.part("bid-row"), display: "list" },
						[el("loop-empty", "", {}, [text("No bids yet.")])]),
				], { attributes: [{ name: "data-more-bids", value: "15" }] }),
			]),
		]),
		related("Related", [
			["News & Events", "Bid bulletins and public notices", "/category/notices"],
			["Contact", "Ask us about a bid", LINKS.contact],
		]),
	]),
});
