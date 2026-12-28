/**
 * /contact: numbers, email and the main office. The old page's message form is not rebuilt: it needs
 * a mailbox and an email service that COTELCO has to choose.
 */
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { button, color, el, flex, grid, heading, layout, link, px, sp, text, tile } from "../lib/nodes.mjs";
import { column, part, plainHeader, related } from "../lib/service-page.mjs";

export const contact = () => ({
	title: "Contact",
	slug: "contact",
	layout: layout("contact", [
		plainHeader({
			name: "Contact",
			statement: "Talk to us, day or night.",
			lead: "The hotline is open 24/7. No power? Call it first.",
			actions: [
				button("Main office", "#office", "button is-secondary", { iconSvg: ARROW_DOWN }),
				button("Offices near you", LINKS.offices, "button is-tertiary"),
			],
		}),
		part("Call or write", [], [
			grid("tile_grid", { columns: 2, columnsMobile: 1 }, [
				tile("Hotline, 24/7", CONTACT.mobile.label, CONTACT.mobile.href),
				tile("Email", CONTACT.email.label, CONTACT.email.href),
				tile("Main office", CONTACT.landline.label, CONTACT.landline.href),
				tile("Main office", CONTACT.landline2.label, CONTACT.landline2.href),
			], { style: { borderWidth: px(1), borderStyle: "solid", borderColor: color("border") } }),
		]),
		part("Main office", [
			CONTACT.address,
			link("See all 12 offices", LINKS.offices, "text-style-link"),
		], [
			el("map", "", {
				provider: "google", zoom: 16, embed: true, height: 420, linkText: "Open in Google Maps",
				address: "COTELCO Main Office, Matalam, Cotabato",
			}),
		], { htmlId: "office" }),
		related("Find it faster", [
			["No power", "What to check before you call", LINKS.interruptions],
			["New connection", "Steps, papers and fees", LINKS.newConnection],
			["Your bill", "Common questions", LINKS.billFaqs],
		]),
	]),
});
