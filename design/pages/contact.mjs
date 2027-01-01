/**
 * /contact: numbers, a message form and the main office. The form is one of EmDash's Forms plugin
 * (admin > Forms), which keeps every message and emails it to COTELCO.
 */
import { EMAIL, MOBILE, NAME } from "../../src/utils/contact-fields.ts";
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN } from "../lib/icons.mjs";
import { box, button, color, el, flex, grid, heading, layout, link, px, sp, text, tile } from "../lib/nodes.mjs";
import { column, part, related } from "../lib/service-page.mjs";

/**
 * "Day or night", as it is now: the hotline number under a sky at the hour it is in Cotabato, which the
 * visitor can change. The sky, its sun and moon and the hours are code (day-night.ts, site.css).
 */
export const contactHero = () => {
	const words = box("padding-global", [box("container-large", [
		flex("", [
			heading(1, "Contact", "text-style-label"),
			text("Talk to us, day or night.", "", {
				style: { fontSize: { var: "fluid-display-01", from: "fontSize" }, fontWeight: 300, lineHeight: 1.15 },
			}),
			text("The hotline is open 24/7. No power? Call it first.", "text-style-lead"),
			button("Send a message", "#message", "button is-tertiary", { iconSvg: ARROW_DOWN }),
		], { style: column("06") }),
		link(CONTACT.mobile.label, CONTACT.mobile.href, "", {
			editorLabel: "Hotline number", attributes: [{ name: "data-sky-number", value: "" }],
		}),
	])], { editorLabel: "Words", attributes: [{ name: "data-sky-words", value: "" }] });
	return el("container", "section_header", { tag: "section" }, [
		box("", [words], { editorLabel: "Sky (day and night)", attributes: [{ name: "data-day-night", value: "" }] }),
	], { editorLabel: "Section: header", style: { backgroundColor: color("brand-yellow") } });
};

const field = (type, name, label, extra = {}) => ({ id: name, type, name, label, required: true, width: "full", ...extra });
/** Shown when a field is filled in wrongly: by the page (from EmVB) and by the server (from the form). */
const HINTS = {
	name: "Enter your first and last name, such as Juan dela Cruz.",
	email: "Enter a complete email address, such as your@email.com.",
	phone: "Enter a Philippine mobile number, such as +63 966 123 4567.",
};
const PLACEHOLDERS = { name: "Juan dela Cruz", email: "your@email.com", phone: "+63 966 123 4567", message: "Tell us anything..." };
/** What the Forms plugin needs to create the form. Its fields and the page's go by the same names. */
export const CONTACT_FORM = {
	name: "Message from the website",
	slug: "contact",
	pages: [{ fields: [
		field("text", "name", "Name", { validation: { maxLength: 120, pattern: NAME, patternMessage: HINTS.name } }),
		field("email", "email", "Email", { validation: { maxLength: 200, pattern: EMAIL, patternMessage: HINTS.email } }),
		field("tel", "phone", "Mobile number (optional)", { required: false, validation: { maxLength: 40, pattern: MOBILE, patternMessage: HINTS.phone } }),
		field("select", "topic", "What is it about?", {
			options: ["Bill or payment", "Power interruption", "New connection", "Bids", "Something else"].map((label) => ({ label, value: label })),
		}),
		field("textarea", "message", "Message", { validation: { minLength: 10, maxLength: 4000 } }),
	] }],
	settings: {
		confirmationMessage: "Thank you. Your message has been sent to COTELCO.",
		notifyEmails: [CONTACT.email.label],
		spamProtection: "honeypot",
		submitLabel: "Send message",
	},
};

const message = (formId) =>
	part("Send a message", [
		text("No power? Call the hotline instead. It is open 24/7.", "text-color-secondary"),
	], [
		el("form", "", { formId }, [
			...CONTACT_FORM.pages[0].fields.map(({ type, name, label }) =>
				el(type === "select" || type === "textarea" ? type : "text-input", "",
					{ field: name, label, ...(PLACEHOLDERS[name] && { placeholder: PLACEHOLDERS[name] }) }, undefined,
					HINTS[name] && { attributes: [{ name: "data-hint", value: HINTS[name] }] })),
			flex("", [
				text("How COTELCO handles your details:", "text-style-body-01 text-color-secondary"),
				link("Privacy notice", LINKS.privacy, "text-style-link"),
			], { style: { flexDirection: "row", flexWrap: "wrap", gap: sp("04") } }),
			el("submit", "", { label: CONTACT_FORM.settings.submitLabel }),
		], { editorLabel: "Message form (fields and recipient: admin > Forms)" }),
	], { htmlId: "message" });

export const contact = (ctx) => ({
	title: "Contact",
	slug: "contact",
	layout: layout("contact", [
		contactHero(),
		part("Call or write", [], [
			grid("tile_grid", { columns: 2, columnsMobile: 1 }, [
				tile("Hotline, 24/7", CONTACT.mobile.label, CONTACT.mobile.href),
				tile("Email", CONTACT.email.label, CONTACT.email.href),
				tile("Main office", CONTACT.landline.label, CONTACT.landline.href),
				tile("Main office", CONTACT.landline2.label, CONTACT.landline2.href),
			], { style: { borderWidth: px(1), borderStyle: "solid", borderColor: color("border") } }),
		]),
		message(ctx.form("contact")),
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
