/**
 * /community-programs: one page for the old site's Corporate Social Responsibility (2018), MCEP Corner
 * (2018) and Pamaskong Regalo pages, and its post on Pamaskong Handog (February 2020), in our words.
 * src/scripts/community.ts moves the photo panels, the houses and the parol.
 * DRAFT: COTELCO must confirm which programs still run.
 */
import { LINKS } from "../links.mjs";
import { BILL, PEOPLE, PLUG, POWER } from "../lib/icons.mjs";
import { box, button, color, el, flex, grid, heading, layout, line, link, px, rem, section, sp, text } from "../lib/nodes.mjs";
import { column, related, rise, serviceHeader } from "../lib/service-page.mjs";

export const COMMUNITY_PHOTO = "hero-community.webp";

const hook = (name, value = "") => ({ name, value });
const full = { value: 100, unit: "%" };
const size = (id) => ({ var: id, from: "fontSize" });

/** The photos carry the dates of the events. The one of the joint meeting is matched by its date, 23 February 2018. */
const STORIES = [
	["gallery-social-8.webp", "Kidapawan City, early 2018", "Members’ concerns, on the table",
		"The councils of Kidapawan East and Magpet met to go through members’ complaints, requests and problems, and bring them to the Board and management.", "center"],
	["gallery-social-2.webp", "Makilala, 21 March 2018", "Health care for a far sitio",
		"The council supported a medical outreach in Sitio Concepcion, Barangay Biangan. About 300 residents had check-ups, laboratory and dental care, and free medicines.", "center"],
	["gallery-social-5.webp", "Kabacan, 23 March 2018", "Electricity explained",
		"For Women’s Month, the council held a symposium on electrification for women’s groups, with the Department of Social Welfare and Development.", "left"],
];

/** Photo panels side by side. community.ts opens one at a time; without it all three show their story. */
const councils = (ctx) =>
	section("part", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			heading(2, "Member councils", "", { style: { motion: rise } }),
			flex("column-span-3", [
				text("The Multi-Sectoral Electrification Advisory Council (MSEAC) brings members’ complaints and requests to the Board and management, and supports COTELCO’s programs.", "text-style-lead", { style: { maxWidth: rem(44) } }),
				link("See the photos", LINKS.communityPhotos, "text-style-link"),
			], { style: column("05", { motion: rise }) }),
		]),
		box("", STORIES.map(([photo, when, title, story, position]) => box("", [
			el("image", "", { ...ctx.image(photo, ""), decorative: true }, undefined, {
				style: { position: "absolute", top: px(0), left: px(0), width: full, height: full, objectFit: "cover", objectPosition: position },
			}),
			flex("", [
				text(when, "text-style-label"),
				heading(3, title, "", { style: { fontSize: size("fluid-heading-04"), fontWeight: 400, lineHeight: 1.25 } }),
				box("", [text(story, "", { style: { maxWidth: rem(34) } })], { editorLabel: "Story", attributes: [hook("data-story-text")] }),
			], { editorLabel: "Words", style: column("03", { position: "relative", zIndex: 1, width: full }) }),
		], {
			editorLabel: when,
			attributes: [hook("data-story")],
			style: { position: "relative", overflow: "hidden", backgroundColor: color("surface-inverse"), color: color("text-inverse") },
		})), { editorLabel: "Stories", attributes: [hook("data-stories")], style: { marginTop: sp("09") } }),
	], { padding: "padding-section-medium", extra: { htmlId: "mseac" } });

/** One house for each of the 348 barangays, 29 by 12. */
const HOUSES = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240"><defs><symbol id="house" viewBox="0 0 14 14"><path d="M7 0L14 6V14H0V6Z" fill="currentColor"/><path d="M5.5 8H8.5V14H5.5Z" fill="var(--emvb-c-surface-night)"/></symbol></defs>${
	Array.from({ length: 348 }, (_, i) =>
		`<use href="#house" x="${(i % 29) * 20 + 3}" y="${Math.floor(i / 29) * 20 + 3 + ((i * 7) % 5) - 2}" width="14" height="14"/>`).join("")
}</svg>`;

const duty = (markup, value) =>
	flex("", [el("svg", "", { markup, decorative: true, size: 24 }, undefined, { style: { color: color("brand-yellow") } }), text(value, "heading-style-03")], {
		style: column("06", { ...line("Top"), borderColor: color("border-inverse"), paddingTop: sp("05"), paddingBottom: sp("05") }),
	});

/** community.ts lets the light spread from house to house. Without it, every house is lit. */
const barangay = () =>
	section("part", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("", [
				heading(2, "COTELCO ng Barangay"),
				text("Barangay chapters of the National Center of Electric Cooperative Consumers (NCECCO). They began in Banisilan, then Carmen.", "text-color-inverse-muted", { style: { maxWidth: rem(36) } }),
				box("", [
					text("348", "rates_figure", { attributes: [hook("data-houses-count")] }),
					text("barangays. In 2018, the goal was a chapter in every one.", "text-color-inverse-muted", { style: { marginTop: sp("04") } }),
				], { style: { marginTop: sp("05") } }),
				flex("", [
					button("Light them again", undefined, "button is-tertiary", {}, { attributes: [hook("data-houses-again")] }),
					text("Or press any house.", "text-style-body-01 text-color-inverse-muted"),
				], { editorLabel: "Shown when the lights can move", attributes: [hook("data-houses-controls")], style: column("04") }),
			], { style: column("05") }),
			box("column-span-3", [el("svg", "", { markup: HOUSES, decorative: true, size: 1000 })], {
				editorLabel: "348 houses", attributes: [hook("data-houses-field")],
			}),
		], { attributes: [hook("data-houses")] }),
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			heading(3, "What a chapter does", "heading-style-03"),
			grid("column-span-3", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
				duty(PEOPLE, "Checks new applicants"),
				duty(POWER, "Clears the lines regularly"),
				duty(PLUG, "Campaigns against illegal connections"),
				duty(BILL, "Collects monthly payments"),
			], { style: { gap: sp("07"), motion: rise } }),
		], { style: { marginTop: sp("10") } }),
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			heading(3, "Who is in it", "heading-style-03"),
			flex("column-span-3", [
				"Farmers", "Youth", "Business", "Senior citizens", "The barangay council", "Teachers", "Government employees",
				"Indigenous Peoples", "Religious groups", "Women’s groups",
			].map((name) => text(name, "", { style: { fontSize: size("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18 } })), {
				editorLabel: "Groups",
				attributes: [hook("data-groups")],
				style: { flexDirection: "row", flexWrap: "wrap", gap: sp("07"), motion: rise },
			}),
		], { style: { marginTop: sp("10") } }),
	], {
		padding: "padding-section-large",
		extra: { htmlId: "barangay", style: { backgroundColor: color("surface-night"), color: color("text-inverse") } },
	});

/** A parol, the Philippine Christmas star. Each panel is a lamp: `ring angle` in its id, for the light patterns. */
const parol = () => {
	const at = (r, deg) => `${(250 + r * Math.sin(deg * Math.PI / 180)).toFixed(1)} ${(270 - r * Math.cos(deg * Math.PI / 180)).toFixed(1)}`;
	const lamp = (ring, deg, d) => `<path id="lamp-${ring}-${Math.round(deg)}" d="${d}"/>`;
	const each = (n, draw) => Array.from({ length: n }, (_, i) => draw(i * 360 / n, 360 / n)).join("");
	const petals = each(20, (a, s) => lamp(4, a, `M${at(196, a - s / 2)}Q${at(262, a - s / 2.2)} ${at(238, a)}Q${at(262, a + s / 2.2)} ${at(196, a + s / 2)}Z`));
	const band = each(20, (a, s) => lamp(3, a, `M${at(172, a - s / 2)}L${at(196, a - s / 2)}A196 196 0 0 1 ${at(196, a + s / 2)}L${at(172, a + s / 2)}A172 172 0 0 0 ${at(172, a - s / 2)}Z`));
	const points = each(5, (a) => lamp(2, a, `M${at(66, a - 36)}L${at(172, a)}L${at(66, a)}Z`) + lamp(5, a, `M${at(66, a + 36)}L${at(172, a)}L${at(66, a)}Z`));
	const gaps = each(5, (a) => lamp(3, a + 36, `M${at(172, a)}L${at(66, a + 36)}L${at(172, a + 72)}A172 172 0 0 0 ${at(172, a)}Z`));
	const heart = each(10, (a, s) => lamp(1, a, `M250 270L${at(66, a)}L${at(66, a + s)}Z`));
	const tail = (x) => `<path d="M${x} 462V500" fill="none"/>${[-16, -8, 0, 8, 16].map((d) => `<path d="M${x} 500L${x + d} 590" fill="none"/>`).join("")}<circle cx="${x}" cy="500" r="9" fill="currentColor"/>`;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 600" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M250 0V40" fill="none"/>${tail(150)}${tail(350)}${petals}${band}${gaps}${points}${heart}</svg>`;
};

/** community.ts plays a pattern of lights on the parol. Without it, all its lamps are on. */
const pamasko = () =>
	section("part", [
		grid("", { columns: 2, columnsTablet: 1 }, [
			flex("", [
				heading(2, "Pamaskong Handog"),
				text("Christmas gift-giving by the Cotelco Workers’ Association."),
				text("Food and gifts for more than 100 people.", "", {
					style: { fontSize: size("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, marginTop: sp("07"), motion: rise },
				}),
				text("In Barangay Binoligan and Barangay Singao, Kidapawan City, on 6\u00a0December\u00a02019.", "text-style-lead", { style: { motion: rise } }),
				button("Change the lights", undefined, "button is-secondary", {}, { attributes: [hook("data-parol-next")], style: { marginTop: sp("05") } }),
			], { style: column("05") }),
			box("", [el("svg", "", { markup: parol(), decorative: true, size: 500 })], { editorLabel: "Parol", attributes: [hook("data-parol")] }),
		], { style: { gap: sp("07"), alignItems: "center" } }),
	], {
		padding: "padding-section-large",
		extra: { htmlId: "pamasko", style: { overflow: "hidden", backgroundColor: color("brand-yellow") } },
	});

export const communityPrograms = (ctx) => ({
	title: "Community programs",
	slug: "community-programs",
	layout: layout("community", [
		serviceHeader(ctx, LINKS.community, {
			name: "Community programs",
			statement: "Our members and employees, at work in their communities.",
			lead: "Councils that speak for each district, chapters in the barangays, and gifts at Christmas.",
			photo: COMMUNITY_PHOTO,
		}),
		councils(ctx),
		barangay(),
		pamasko(),
		related("More from COTELCO", [
			["Programs", "Scholarship program", LINKS.scholarship],
			["Stories", "Community & safety news", "/category/community"],
		]),
	]),
});
