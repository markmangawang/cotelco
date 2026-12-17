/**
 * /management-staff, in the About menu. Its sections follow remote.com/about: centred headline on a
 * colour fade, map with name tags, one large line, two lists of principles, the team's cards, a
 * film, the departments. Their customer quotes are left out: COTELCO has no testimonials.
 *
 * Names and titles are from the chart on cotelco.com.ph/about-us-2/management-staff/ (Aug 2024),
 * with "Dept." and "CORPLAN" written out. Lines marked DRAFT were written for this page. The six
 * managers' portraits are STAND-INS from remote.com, for layout only: never publish them. See the
 * memory note `content-to-validate`.
 *
 * Code (site.css, `data-staff-map` and `data-staff-grid`), as EmVB has no setting for it: the map's
 * tags dropping in and the current along its lines, the cards taking turns, the portrait's zoom.
 * The film reuses the hymn page's player (src/scripts/hymn-player.ts).
 */
import { POWER_LINES, TOWN_SHAPES } from "../content/towns.mjs";
import { LINKS } from "../links.mjs";
import { BILL, COMMUNITY, COMPANY, NOTICE, POWER, RATES, SQUARE } from "../lib/icons.mjs";
import { box, color, el, flex, grid, heading, layout, line, link, px, rem, section, sp, text } from "../lib/nodes.mjs";
import { TOWNS, VALUES } from "./company-profile.mjs";
import { tile } from "./home.mjs";

const fs = (id) => ({ var: id, from: "fontSize" });
const full = { value: 100, unit: "%" };
const column = (gap, extra = {}) => ({ flexDirection: "column", alignItems: "flex-start", gap: sp(gap), ...extra });
const centred = (gap, extra = {}) => column(gap, { alignItems: "center", textAlign: "center", ...extra });
const rise = { entrance: { type: "fade-up", duration: 400, trigger: "view" } };
const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });
const display = { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15 };
const fade = (...stops) => ({
	gradient: { type: "linear", angle: 180, stops: stops.map(([id, at]) => ({ color: color(id), at })) },
});
const marker = () =>
	el("svg", "", { markup: SQUARE, decorative: true, size: 12 }, undefined, {
		style: { color: color("brand-yellow"), flexShrink: 0 },
	});

// ---------- Content ----------

const GM = { name: "Joel V. de Guzman Jr.", title: "General Manager" };

/** Name | title | colour behind the portrait. In the chart's order. */
const MANAGERS = [
	["Balfredo J. Layron", "Corporate Planning Manager", "brand-yellow"],
	["Leonora B. Marimon", "Acting Area Services Department Manager", "border"],
	["Ronna Mae L. Mordeno", "Finance Services Department Manager", "brand-yellow-light"],
	["Michael Oliver D. Mordeno", "Technical Services Department Manager", "brand-yellow-light"],
	["Cresmasita L. Golosino", "Institutional Services Department Manager", "brand-yellow"],
	["Darwin C. Fajardo", "Acting Internal Audit Manager", "border"],
];
export const STAFF_PHOTOS = MANAGERS.map((_, i) => `staff-placeholder-${i + 1}.webp`);

/** COTELCO's words, from the company profile. */
const GUIDES = [
	["Mission", "To consistently deliver an exemplary performance in providing adequate, competitive and reliable electric service towards consumer satisfaction."],
	["Guiding principle", "Total electrification of the countryside."],
	["Truthfulness", "Upholding the value of truthfulness in everything we do and being open to scrutiny."],
];

/** Icon | department | what it does (DRAFT, all six) | link. */
const DEPARTMENTS = [
	[RATES, "Corporate Planning", "Sets the cooperative’s plans and follows their progress.", "See our milestones", LINKS.companyProfile],
	[COMPANY, "Area Services", "Runs the area offices that serve member-consumers near home.", "Find an office", "/#service-pay"],
	[BILL, "Finance Services", "Looks after the cooperative’s funds, billing and collection.", "See the power rates", LINKS.rates],
	[POWER, "Technical Services", "Builds, maintains and restores the power lines.", "Read power advisories", LINKS.advisories],
	[COMMUNITY, "Institutional Services", "Works with member-consumers, staff and communities.", "Read community news", "/category/community"],
	[NOTICE, "Internal Audit", "Checks that funds and procedures are handled as they should be.", "Read our principles", LINKS.companyProfile],
];

// ---------- Map ----------

/** The flat franchise map, turned and tilted so it lies down like a model on a table. */
const TILT = (() => {
	const turn = (-24 * Math.PI) / 180;
	const [scale, squash] = [1.12, 0.6];
	return [Math.cos(turn) * scale, Math.sin(turn) * scale * squash, -Math.sin(turn) * scale, Math.cos(turn) * scale * squash, 10, 320]
		.map((n) => +n.toFixed(4));
})();
const tilt = (x, y) => [TILT[0] * x + TILT[2] * y + TILT[4], TILT[1] * x + TILT[3] * y + TILT[5]].map(Math.round);

/** A tag on a pole: the office's town, and what the office is. */
const pin = ([name, slug, office]) => {
	const { x, y } = TOWN_SHAPES[slug];
	const [px0, py] = tilt(x, y);
	const main = office === "Main office";
	const width = Math.round(Math.max(name.length * 8.4, office.length * 6.6) + 38);
	const top = py - 92;
	// Matalam's tag hangs to the left, clear of Antipas.
	const left = main ? px0 - width + 16 : px0 - 16;
	return `<g id="pin-${slug}"><path d="M${px0} ${py}V${top + 46}" stroke="#15130E" stroke-width="1.5" fill="none"/><rect x="${px0 - 5}" y="${py - 5}" width="10" height="10" fill="${main ? "#FEBE00" : "#FFFFFF"}" stroke="#15130E" stroke-width="1.5"/><rect x="${left}" y="${top}" width="${width}" height="46" fill="#15130E"/><rect x="${left}" y="${top}" width="4" height="46" fill="${main ? "#FEBE00" : "#B9C4C9"}"/><text x="${left + 16}" y="${top + 20}" font-size="15" font-weight="600" fill="#FFFFFF">${name}</text><text x="${left + 16}" y="${top + 37}" font-size="12" fill="#B9C4C9">${office}</text></g>`;
};

const shapes = (fill, stroke, extra = "") =>
	TOWNS.map(([, slug]) => `<path d="${TOWN_SHAPES[slug].d}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"${extra}/>`).join("");
const matrix = (drop = 0) => `matrix(${TILT.slice(0, 5).join(" ")} ${TILT[5] + drop})`;
const wires = POWER_LINES.split("M").filter(Boolean).map((d) => `<path d="M${d}"/>`).join("");
// Back to front, so a tag near the bottom covers one behind it.
const pins = TOWNS.filter(([, , office]) => office)
	.sort((a, b) => tilt(TOWN_SHAPES[a[1]].x, TOWN_SHAPES[a[1]].y)[1] - tilt(TOWN_SHAPES[b[1]].x, TOWN_SHAPES[b[1]].y)[1])
	.map(pin).join("");

const MAP_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 180 880 605"><g id="slab"><g transform="${matrix(18)}">${shapes("#7A5900", "#7A5900")}</g><g transform="${matrix(14)}">${shapes("#EDAF00", "#EDAF00")}</g></g><g transform="${matrix()}">${shapes("#FFFFFF", "#EDAF00")}<g id="wires" fill="none" stroke="#5C574C" stroke-width="1.5" stroke-linejoin="round">${wires}</g><g id="current" fill="none" stroke="#FEBE00" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${wires}</g></g>${pins}</svg>`;

// ---------- Sections ----------

const revealLine = (value) =>
	text(value, "", {
		attributes: [{ name: "data-reveal", value: "" }],
		style: {
			...display,
			motion: { scroll: { effects: [{ type: "blur", from: 10, to: 0 }, { type: "fade", from: 15, to: 100 }], range: "enter" } },
		},
	});

/** Headline, map and the large line share one fade of yellow, as remote.com's do. */
const hero = () =>
	section("header", [
		flex("", [
			flex("", [
				heading(1, "Management staff", "text-style-label", { style: { motion: intro() } }),
				// DRAFT
				text("The people behind the power.", "", { style: { ...display, motion: intro(120) } }),
				// DRAFT
				text("Our General Manager and six managers run the cooperative day to day, for its member-consumers in twelve towns.", "text-style-lead", {
					style: { motion: intro(300) },
				}),
			], { style: centred("06") }),
			el("svg", "", { markup: MAP_MARKUP, title: "COTELCO’s franchise area, with its main office in Matalam and outlying offices in Antipas, Kabacan, Kidapawan City and Mlang", size: 900 }, undefined, {
				editorLabel: "Map of offices",
				attributes: [{ name: "data-staff-map", value: "" }],
				style: { width: full, motion: intro(450) },
			}),
			// DRAFT
			flex("", [revealLine("One team"), revealLine("across twelve towns.")], { style: centred("01") }),
		], { style: centred("09", { width: full }) }),
	], { extra: { style: fade(["brand-yellow", 0], ["brand-yellow", 12], ["brand-yellow-light", 55], ["background", 100]) } });

/** Title on the left, staying in view; the rows beside it, a line between them. */
export const principles = (title, lead, rows) =>
	grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
		flex("", [heading(2, title, "", { style: { fontSize: fs("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18 } }), text(lead, "text-style-lead text-color-secondary")], {
			style: column("05", { position: "sticky", top: px(112), alignSelf: "flex-start", minWidth: px(0), motion: rise }),
			devices: { tablet: { position: "static" } },
		}),
		flex("", rows.map(([name, body], i) =>
			flex("", [heading(3, name, "heading-style-03"), text(body, "text-rich-text text-color-secondary")], {
				style: column("03", {
					width: full,
					paddingTop: i ? sp("06") : px(0),
					paddingBottom: sp("06"),
					...(i < rows.length - 1 ? line("Bottom") : {}),
					motion: rise,
				}),
			})), { style: column("01", { gap: px(0), minWidth: px(0) }) }),
	]);

const values = () =>
	section("values", [
		flex("", [
			// DRAFT: the two lines under the titles.
			principles("Our core values", "How we work with every member-consumer, and with each other.", VALUES),
			principles("Our foundation", "What the cooperative was built to do.", GUIDES),
		], { style: column("12", { alignItems: "stretch" }) }),
	]);

/** The description in the dialog a card opens (src/scripts/person-cards.ts). site.css hides it on the card. */
export const personDetails = (children) =>
	flex("", children, {
		editorLabel: "Description (shown in the pop-up)",
		attributes: [{ name: "data-person-details", value: "" }],
		style: column("04", { paddingTop: sp("04") }),
	});

/** DRAFT. Used on both pages. */
export const aboutManager = () => [
	text(`${GM.name} heads the management staff and runs the cooperative day to day.`, "text-style-body-01"),
	text("The General Manager also sits on the Board of Directors as ex-officio member.", "text-style-body-01"),
	link("Read the GM’s Corner", LINKS.generalManagerCorner, "text-style-link"),
];

/** DRAFT: the department's line from further down the page. */
const aboutStaff = (i) => {
	const [name, title] = MANAGERS[i];
	const [, department, work] = DEPARTMENTS[i];
	return [
		text(`${name} is ${title.startsWith("Acting") ? "the acting head" : "the head"} of ${department}.`, "text-style-body-01"),
		text(work.replace(/^(\w+)/, (verb) => `The department ${verb.toLowerCase()}`), "text-style-body-01"),
	];
};

/**
 * One card, styled by the `staff_card` classes (site-styles.mjs): change a class and all seven
 * follow. Only the panel's colour is the card's own. Any cut-out, square or wider, fills the panel.
 */
const staffCard = (name, title, about, image, shade, { media } = {}) =>
	flex("staff_card", [
		box("staff_card-media", [el("image", "staff_card-image", image)], {
			...media,
			style: { backgroundColor: color(shade) },
		}),
		flex("staff_card-content", [
			heading(3, name, "heading-style-03"),
			text(title, "text-style-body-01 text-color-secondary"),
			personDetails(about),
		]),
	], { editorLabel: `Card: ${name}`, style: { motion: rise } });

/** COTELCO's own photo, its white turned sand. */
const gmCard = (ctx) =>
	staffCard(GM.name, GM.title, aboutManager(), ctx.image("board-de-guzman.webp", `${GM.name}, General Manager of COTELCO`), "surface-muted", {
		media: { attributes: [{ name: "data-gm-portrait", value: "" }] },
	});

const managerCard = (ctx) => ([name, title, shade], i) =>
	// DRAFT: a stand-in from remote.com until COTELCO sends this manager's photo.
	staffCard(name, title, aboutStaff(i), ctx.image(STAFF_PHOTOS[i], `Stand-in picture: photo of ${name} to come`), shade);

const team = (ctx) =>
	section("team", [
		flex("", [
			flex("", [
				heading(2, "Meet our management staff.", "", { style: { fontSize: fs("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18, maxWidth: rem(32) } }),
				// DRAFT
				text("The managers accountable for keeping the power on, the books in order and our offices open to you.", "text-style-lead"),
			], { style: column("05", { motion: rise }) }),
			grid("", { columns: 4, columnsTablet: 3, columnsMobile: 1 }, [gmCard(ctx), ...MANAGERS.map(managerCard(ctx))], {
				attributes: [{ name: "data-staff-grid", value: "4" }],
				style: { width: full, gap: sp("06"), alignItems: "stretch" },
			}),
		], { style: column("09") }),
	], { extra: { style: { backgroundColor: color("surface") } } });

const film = (ctx) =>
	section("film", [
		flex("", [
			flex("", [
				// DRAFT
				heading(2, "The song we serve by.", "", { style: { fontSize: fs("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18 } }),
				text("Press play for the COTELCO Hymn.", "text-style-lead"),
			], { style: centred("05", { motion: rise }) }),
			box("", [
				el("video", "", { url: ctx.url("cotelco-hymn-720.mp4"), title: "COTELCO Hymn", mediaId: ctx.id("cotelco-hymn-720.mp4") }, undefined, {
					style: { width: full, aspectRatio: "16/9", objectFit: "contain" },
				}),
			], {
				editorLabel: "Hymn player",
				attributes: [{ name: "data-hymn-player", value: "" }, { name: "data-poster", value: ctx.url("cotelco-hymn-poster.jpg") }],
				style: { position: "relative", width: full, maxWidth: rem(72), backgroundColor: color("surface-inverse") },
			}),
			link("Sing along with the lyrics", LINKS.hymn, "text-style-link", { style: { color: color("text-primary") } }),
		], { style: centred("08") }),
	], { extra: { style: fade(["surface", 0], ["brand-yellow-light", 45], ["brand-yellow", 100]) } });

const department = ([markup, name, body, label, href]) =>
	flex("", [
		flex("", [el("svg", "", { markup, decorative: true, size: 24 })], {
			style: { alignItems: "center", justifyContent: "center", width: px(48), height: px(48), backgroundColor: color("brand-yellow-light") },
		}),
		flex("", [heading(3, name, "heading-style-03"), text(body, "text-color-secondary")], { style: column("03") }),
		link(label, href, "text-style-link"),
	], {
		editorLabel: `Department: ${name}`,
		style: column("05", { ...line("Top"), paddingTop: sp("05"), paddingBottom: sp("07"), motion: rise }),
		states: { hover: { borderColor: color("text-primary") } },
	});

const departments = () =>
	section("departments", [
		flex("", [
			// DRAFT
			heading(2, "The departments they lead.", "", { style: { fontSize: fs("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18, motion: rise } }),
			grid("", { columns: 3, columnsTablet: 2, columnsMobile: 1 }, DEPARTMENTS.map(department), {
				attributes: [{ name: "data-staff-grid", value: "" }],
				style: { width: full, gap: sp("07") },
			}),
		], { style: column("09") }),
	]);

const onSand = { states: { hover: { backgroundColor: color("brand-yellow-light") } } };
const more = () =>
	section("more", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [heading(2, "More about COTELCO")], { style: { motion: rise } }),
			grid("tile_grid column-span-3", { columns: 3, columnsTablet: 1 }, [
				{ ...tile("About us", "Company profile", LINKS.companyProfile), ...onSand },
				{ ...tile("A message", "GM’s Corner", LINKS.generalManagerCorner), ...onSand },
				{ ...tile("Governance", "Board of directors", LINKS.board), ...onSand },
			], { attributes: [{ name: "data-profile-motion", value: "" }], style: { motion: rise } }),
		]),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });

export const managementStaff = (ctx) => ({
	title: "Management Staff",
	slug: "management-staff",
	layout: layout("staff", [hero(), values(), team(ctx), film(ctx), departments(), more()]),
});
