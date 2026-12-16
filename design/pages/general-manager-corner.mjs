/**
 * /general-manager-corner (was /gms-corner, which redirects here), the General Manager's page in the About menu: a letter page. Header, the GM's
 * portrait staying beside the message, the message's closing line as a quote band, then links to
 * the rest of About.
 *
 * The message is COTELCO's, from cotelco.com.ph/about-us-2/gms-corner/ (unsigned there), lightly
 * edited for grammar and tense. It was written after the October 2019 earthquakes, before the current GM's term, so it
 * is shown as COTELCO's message and not signed with his name. The GM's name is from the photo's
 * title on that page and a PNA article (Aug 2024). See the memory note `content-to-validate`.
 *
 * EmVB: entrances, the sticky portrait, and the quote's scroll effect (slowed in site.css by
 * `data-reveal`, shared with the company profile). Code: one site.css rule blends the portrait's white
 * backdrop into sand (`data-gm-portrait`), as EmVB has no blend setting. The day numbers' roll is a small script, `reel-numbers.ts`.
 */
import { LINKS } from "../links.mjs";
import { CALENDAR, SQUARE } from "../lib/icons.mjs";
import { box, color, el, flex, grid, heading, layout, px, rem, section, sp, text } from "../lib/nodes.mjs";
import { tile } from "./home.mjs";

const fs = (id) => ({ var: id, from: "fontSize" });
const column = (gap, extra = {}) => ({ flexDirection: "column", alignItems: "flex-start", gap: sp(gap), ...extra });
const rise = { entrance: { type: "fade-up", duration: 400, trigger: "view" } };
const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });
const onSand = { states: { hover: { backgroundColor: color("brand-yellow-light") } } };
const marker = () =>
	el("svg", "", { markup: SQUARE, decorative: true, size: 12 }, undefined, {
		style: { color: color("brand-yellow"), flexShrink: 0 },
	});

// ---------- Content ----------

const GM = { name: "Joel V. de Guzman Jr.", title: "General Manager" };

const MESSAGE = [
	"In the last two quarters of 2019, COTELCO was wrapping up the year in the most positive way it should be, until a series of earthquakes rocked its coverage area. October 16, 29 and 31 were days unforgettable to the people of the Province. On these days the earthquakes wreaked havoc on lives, properties, schools, hospitals and government offices. Trauma was imminent, and many were forced to stay in evacuation centers and makeshift tents. The earthquakes created confusion in the lives of the children, displaced many families and even shattered the economy in these areas.",
	"COTELCO was not spared. Many lines were destroyed and buried in the landslides. Employees’ houses were destroyed as well, and the whole operation was affected. But the decision was not to fall into despair, but instead to gather the whole workforce to carry out a massive repair of all damaged lines. Day and night, technical men worked to restore power. Other employees were dispatched to conduct relief operations, and to visit heavily distressed areas to coordinate what help could be given. In fact, the whole community of COTELCO celebrated the yuletide season in the most meaningful way: no parties were held, and more gift packs were distributed to less fortunate member-consumers.",
	"This catastrophe made every individual in Mindanao resilient. Everybody decided to stand up, rebuild, re-assemble and make their lives as normal as possible, however difficult or terrible it may be. The wound that these earthquakes created might be deep and traumatic, but there is a need not to falter. Yes, we cannot control the wrath of nature, and nobody can predict when it will occur again; the only thing we can do is to prepare for the worst and pray.",
];

/** The days named in the message, and the yellow of each tile: deep to light. */
const DAYS = [["16", "brand-yellow-hover"], ["29", "brand-yellow"], ["31", "brand-yellow-light"]];

// ---------- Sections ----------

const header = () =>
	section("header", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			heading(1, "GM’s Corner", "text-style-label text-color-secondary", { style: { motion: intro() } }),
			flex("column-span-3", [
				text("What our General Manager says.", "", {
					style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, maxWidth: rem(48), motion: intro(120) },
				}),
				// DRAFT
				text("Messages from the head of the cooperative to its member-consumers.", "text-style-lead text-color-secondary", {
					style: { motion: intro(300) },
				}),
			], { style: column("06") }),
		], { style: { alignItems: "flex-start" } }),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });

/**
 * The days of the earthquakes, large, each on a tile of yellow, a shade lighter each day, with a
 * calendar in the corner. `data-reel` rolls each number into place like a slot machine as it scrolls
 * in (src/scripts/reel-numbers.ts).
 */
const days = () =>
	flex("", [
		text("The days the earthquakes struck, October 2019", "text-style-label text-color-secondary"),
		grid("", { columns: 3, columnsTablet: 3, columnsMobile: 3 }, DAYS.map(([day, shade]) =>
			flex("", [
				text(day, "", {
					attributes: [{ name: "data-reel", value: "" }],
					style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1 },
				}),
				el("svg", "", { markup: CALENDAR, decorative: true, size: 20 }, undefined, { style: { flexShrink: 0 } }),
			], {
				editorLabel: `Day: October ${day}`,
				style: {
					flexDirection: "row",
					justifyContent: "space-between",
					alignItems: "flex-start",
					gap: sp("03"),
					paddingTop: sp("05"),
					paddingRight: sp("05"),
					paddingBottom: sp("06"),
					paddingLeft: sp("05"),
					color: color("text-primary"),
					backgroundColor: color(shade),
				},
				devices: { mobile: { paddingTop: sp("04"), paddingRight: sp("04"), paddingBottom: sp("05"), paddingLeft: sp("04") } },
			})), { style: { gap: sp("03"), width: { value: 100, unit: "%" } } }),
	], { editorLabel: "Earthquake days", style: column("04", { width: { value: 100, unit: "%" }, paddingTop: sp("05"), paddingBottom: sp("05"), motion: rise }) });

/** Portrait card on the left, staying in view; the message on the right. */
const letter = (ctx) =>
	section("letter", [
		grid("layout_grid", { columns: 3, columnsTablet: 1 }, [
			flex("", [
				// The photo's white backdrop turns sand: site.css multiplies it onto this box (no EmVB setting).
				box("", [
					el("image", "", ctx.image("gm-portrait.jpg", `${GM.name}, General Manager of COTELCO`), undefined, {
						style: { width: { value: 100, unit: "%" }, height: "auto", aspectRatio: "1/1", objectFit: "cover" },
					}),
				], { attributes: [{ name: "data-gm-portrait", value: "" }], style: { width: { value: 100, unit: "%" }, backgroundColor: color("surface-muted") } }),
				flex("", [
					heading(2, GM.name, "heading-style-03"),
					flex("text-style-label text-color-secondary", [marker(), text(GM.title)], {
						style: { flexDirection: "row", alignItems: "center", gap: sp("03") },
					}),
				], { style: column("03") }),
			], {
				editorLabel: "Sticky portrait",
				style: column("05", { position: "sticky", top: px(112), alignSelf: "flex-start", minWidth: px(0), motion: rise }),
				devices: { tablet: { position: "static", maxWidth: rem(24) } },
			}),
			flex("column-span-2", [
				heading(3, "After the October 2019 earthquakes", "text-style-label text-color-secondary", { style: { motion: rise } }),
				text(MESSAGE[0], "text-style-lead", { style: { motion: rise } }),
				days(),
				...MESSAGE.slice(1).map((value) => text(value, "text-rich-text", { style: { motion: rise } })),
			], { style: column("07", { maxWidth: rem(44), marginLeft: "auto", marginRight: "auto" }) }),
		]),
	], { extra: { style: { backgroundColor: color("surface") } } });

/** The message's last line, coming into focus as it scrolls up. Yellow is text only on a dark colour. */
const focusLine = (value) =>
	text(value, "", {
		attributes: [{ name: "data-reveal", value: "" }],
		style: {
			fontSize: fs("fluid-display-01"),
			fontWeight: 300,
			lineHeight: 1.15,
			color: color("brand-yellow"),
			motion: { scroll: { effects: [{ type: "blur", from: 10, to: 0 }, { type: "fade", from: 15, to: 100 }], range: "enter" } },
		},
	});

const quote = () =>
	section("quote", [
		flex("", [
			flex("", [focusLine("“The only thing we can do"), focusLine("is to prepare for the worst"), focusLine("and pray.”")], { style: column("01") }),
			flex("text-style-label", [marker(), text("From the message, 2019")], {
				style: { flexDirection: "row", alignItems: "center", gap: sp("03"), color: color("text-inverse-muted"), motion: rise },
			}),
		], { style: column("07") }),
	], { extra: { style: { backgroundColor: color("surface-night") } } });

/** The rest of About. `data-profile-motion` gives the tiles the company profile's arrow nudge. */
const more = () =>
	section("more", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [heading(2, "More about COTELCO")], { style: { motion: rise } }),
			grid("tile_grid column-span-3", { columns: 3, columnsTablet: 1 }, [
				{ ...tile("About us", "Company profile", LINKS.companyProfile), ...onSand },
				{ ...tile("Our people", "Management staff", LINKS.management), ...onSand },
				{ ...tile("Governance", "Board of directors", LINKS.board), ...onSand },
			], { attributes: [{ name: "data-profile-motion", value: "" }], style: { motion: rise } }),
		]),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });

export const generalManagerCorner = (ctx) => ({
	title: "General Manager Corner",
	slug: "general-manager-corner",
	layout: layout("gm", [header(), letter(ctx), quote(), more()]),
});
