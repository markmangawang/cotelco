/**
 * /power-interruptions: who to call, why the power goes out, and which feeder serves a barangay.
 * The causes are from COTELCO's page of October 2020, shortened. DRAFT: "Before you call".
 */
import { FEEDERS } from "../content/feeders.mjs";
import { CONTACT, LINKS } from "../links.mjs";
import { button, box, el, layout, link } from "../lib/nodes.mjs";
import { cells, otherServices, part, serviceHeader } from "../lib/service-page.mjs";

const CAUSES = [
	["Accidents", "A vehicle hits a post, or a machine cuts a line. The power returns once the post is replaced and the wires are joined again."],
	["Storms", "Lightning can hit wires, transformers or a substation. A typhoon can damage many lines at once, so repairs take longer."],
	["Fires and floods", "We switch off the power in the affected area to keep people safe."],
	["Trees", "Strong wind pushes branches, coconut fronds or bamboo against the wires. At worst, a line burns and falls."],
	["Not enough supply", "When power plants cannot meet the demand of the Mindanao grid, areas take turns without power so the whole system keeps running."],
	["Planned work", "Our crews need a line switched off, usually on a weekend, to maintain and upgrade it.",
		link("See the power advisories", LINKS.advisories, "text-style-link")],
];

export const powerInterruptions = (ctx) => ({
	title: "Power interruptions",
	slug: "power-interruptions",
	layout: layout("outage", [
		serviceHeader(ctx, LINKS.interruptions, {
			name: "Power interruptions",
			statement: "No power? Call us, day or night.",
			lead: "Our hotline is open 24/7. You can also reach the main office by telephone.",
			actions: [
				button(`Hotline ${CONTACT.mobile.label}`, CONTACT.mobile.href, "button is-secondary"),
				button(CONTACT.landline.label, CONTACT.landline.href, "button is-tertiary"),
				button(CONTACT.landline2.label, CONTACT.landline2.href, "button is-tertiary"),
			],
		}),
		// DRAFT
		part("Before you call", ["Three things that help us find the problem faster."], [
			cells(3, [
				["Look around you", "If your neighbors have power, the problem may be inside your home. Check your circuit breaker or fuse first."],
				["Keep away from fallen lines", "Never touch or go near one, even if it looks dead. Tell us where it is."],
				["Know where you are", "Give us your barangay and town, a landmark, and the time the power went out."],
			]),
		]),
		part("Why the power goes out", [], [cells(3, CAUSES)]),
		part("Find your feeder", [
			"A feeder is the line that brings power to your area. Our advisories name the feeders that will be off.",
			"From COTELCO’s list of May 2018. Some areas may have moved to another feeder since.",
		], [
			// src/scripts/feeder-search.ts adds the search box.
			box("", [
				el("data-table", "", { columns: ["Feeder", "Substation", "Places it serves"], rows: FEEDERS.map((row) => row.join("|")) }),
			], { editorLabel: "Feeders", attributes: [{ name: "data-feeder-search", value: "" }] }),
		], { htmlId: "feeder" }),
		otherServices(LINKS.interruptions),
	]),
});
