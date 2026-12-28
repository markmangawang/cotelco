/** /bids: every notice in the `bids` collection, newest first. The documents are still on the old site. */
import { LINKS } from "../links.mjs";
import { el, layout, link, section, split, text } from "../lib/nodes.mjs";
import { plainHeader, related } from "../lib/service-page.mjs";

export const bidsPage = (ctx) => ({
	title: "Bids",
	slug: "bids",
	layout: layout("bids", [
		plainHeader({
			name: "Bids",
			statement: "Bids, awards and notices to proceed.",
			lead: "What COTELCO is buying, and who was chosen to supply it.",
		}),
		section("bids", [
			split("Newest first", [
				text("Select a notice to open its documents.", "text-color-inverse-muted"),
				link("Bids before 2026", LINKS.olderBids, "text-style-link-inverse"),
			], [
				// 50 is EmVB's most for one loop.
				el("loop", "", { collection: "bids", limit: 50, partId: ctx.part("bid-row"), display: "list" },
					[el("loop-empty", "", {}, [text("No open bids.")])]),
			]),
		]),
		related("Related", [
			["News & Events", "Bid bulletins and public notices", "/category/notices"],
			["Contact", "Ask us about a bid", LINKS.contact],
		]),
	]),
});
