/**
 * /board-of-directors, in the About menu. Sister page of /management-staff: the same colour fade,
 * cards and principles, with the franchise map of /company-profile drawn by district.
 *
 * Names, positions, districts and portraits are COTELCO's, from
 * cotelco.com.ph/about-us-2/board-of-directors/ (portraits cropped square, 2022 and Aug 2024).
 * Lines marked DRAFT were written for this page: see the memory note `content-to-validate`.
 *
 * Code, as EmVB has no setting for it: the linemen's moving print dots (src/scripts/halftone.ts), the rows
 * and the map lighting up together (src/scripts/town-map.ts), the cards taking turns and the
 * portrait's zoom (site.css).
 */
import { MAP_BOX, TOWN_SHAPES } from "../content/towns.mjs";
import { ARROW_DOWN, PAUSE } from "../lib/icons.mjs";
import { LINKS } from "../links.mjs";
import { box, button, color, el, flex, grid, heading, layout, px, rem, section, sp, text } from "../lib/nodes.mjs";
import { TOWNS } from "./company-profile.mjs";
import { tile } from "./home.mjs";
import { aboutManager, personDetails, principles } from "./management-staff.mjs";

const fs = (id) => ({ var: id, from: "fontSize" });
const full = { value: 100, unit: "%" };
const column = (gap, extra = {}) => ({ flexDirection: "column", alignItems: "flex-start", gap: sp(gap), ...extra });
const statement = { fontSize: fs("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18 };
const rise = { entrance: { type: "fade-up", duration: 400, trigger: "view" } };
const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });

// ---------- Content ----------

/** District | area | its towns in towns.mjs | director | position | portrait, if COTELCO has one. */
const DISTRICTS = [
	["I", "Kabacan", ["kabacan"], "Jaime S. Calamaan", "Member", "board-calamaan.webp"],
	["II", "Mlang", ["mlang"], "Ronie S. Ibao", "Member", "board-ibao.webp"],
	["III", "Matalam", ["matalam"], "Romeo C. Torres", "Member", "board-torres.webp"],
	["IV", "Carmen and Banisilan", ["carmen", "banisilan"], "Alex D. Deala", "Member", "board-deala.webp"],
	["V", "Tulunan", ["tulunan"], "Voltaire I. Amar", "Member", "board-amar.webp"],
	["VI", "Makilala", ["makilala"], "Arnold A. Asuncion", "Member", "board-asuncion.webp"],
	["VII", "Magpet", ["magpet"], "Ronnie B. Lebrillo", "Vice President"],
	["VIII", "Kidapawan City East", ["kidapawan"], "Engr. Edgardo G. Alada", "Secretary", "board-alada.webp"],
	["IX", "Antipas and Arakan", ["antipas", "arakan"], "Armando P. Pedregosa", "President", "board-pedregosa.webp"],
	["X", "Kidapawan City West", ["kidapawan"], "Alzen Ryan N. Embodo", "Member"],
	["XI", "Pres. Roxas", ["pres-roxas"], "Jeofrey E. Juen", "Treasurer", "board-juen.webp"],
];
const NO_PHOTO = "board-no-photo.webp";
/** gm-portrait.jpg without the strip along its bottom edge. */
const GM_PHOTO = "board-de-guzman.webp";
/** The AGMA group photo, cut out of its room, with its white turned grey. */
const CREW = "board-group-hero.webp";
export const BOARD_PHOTOS = [...DISTRICTS.flatMap((district) => district[5] ?? []), NO_PHOTO, GM_PHOTO, CREW];

const OFFICERS = ["President", "Vice President", "Secretary", "Treasurer"]
	.map((position) => DISTRICTS.find((district) => district[4] === position));
const MEMBERS = DISTRICTS.filter(([, , , , position]) => position === "Member");

/** The first two from the company profile's text, reworded; the third is DRAFT. */
const DUTIES = [
	["Represents member-consumers", "Member-consumers are represented in the cooperative through the Board of Directors, whose members they elect."],
	["Makes the policies", "The board is the cooperative’s policy-making body."],
	["Works with management", "The General Manager sits on the board as ex-officio member. The management staff carries out the board’s policies and runs the cooperative day to day."],
];

/** DRAFT: what each position usually does on a cooperative's board. */
const ROLES = {
	President: "The President leads the board and presides over its meetings.",
	"Vice President": "The Vice President takes the President’s place when the President is away.",
	Secretary: "The Secretary keeps the minutes and records of the board.",
	Treasurer: "The Treasurer watches over the cooperative’s funds on behalf of the board.",
	Member: "As members of the policy-making body, directors bring the concerns of their district to the board and vote on the cooperative’s policies.",
};

// ---------- Cards ----------

/** Styled by the `staff_card` classes, which the management staff's cards share. */
const card = (name, position, area, about, image, { media } = {}) =>
	flex("staff_card", [
		box("staff_card-media", [el("image", "staff_card-image", image)], media),
		flex("staff_card-content", [
			heading(3, name, "heading-style-03"),
			text(position, "text-style-body-01"),
			text(area, "text-style-body-01 text-color-secondary"),
			personDetails(about),
		]),
	], { editorLabel: `Card: ${name}`, style: { motion: rise } });

/** DRAFT, both lines: the first repeats COTELCO's list, the second is the usual work of the position. */
const aboutDirector = ([number, area, , name, position]) => [
	text(`${name} represents the member-consumers of District ${number}, ${area}, on COTELCO’s Board of Directors.`, "text-style-body-01"),
	text(ROLES[position], "text-style-body-01"),
];

const directorCard = (ctx) => (director) => {
	const [number, area, , name, position, photo] = director;
	return card(name, position, `District ${number}, ${area}`, aboutDirector(director),
		photo ? ctx.image(photo, `${name}, ${position} of COTELCO’s Board of Directors`) : ctx.image(NO_PHOTO, `Photo of ${name} to come`));
};

const cards = (children) =>
	grid("", { columns: 4, columnsTablet: 3, columnsMobile: 1 }, children, {
		attributes: [{ name: "data-staff-grid", value: "4" }],
		style: { width: full, gap: sp("06"), alignItems: "stretch" },
	});

// ---------- Sections ----------

/** Any cut-out with a see-through background works here: src/scripts/halftone.ts prints it in dots. */
const crew = (ctx) =>
	box("", [
		el("image", "", ctx.image(CREW, "COTELCO’s management and board members in pink shirts and medals, standing together"), undefined, {
			style: { width: full, height: "auto" },
		}),
		// Wired up by src/scripts/halftone.ts. The square shows the icon; its label is cut off, for screen readers only.
		button("Pause animation", undefined, "button is-secondary", { iconSvg: PAUSE, iconPosition: "before" }, {
			attributes: [{ name: "data-halftone-toggle", value: "" }],
			style: {
				position: "absolute",
				right: sp("06"),
				bottom: sp("06"),
				zIndex: 1,
				width: px(48),
				height: px(48),
				paddingTop: px(0),
				paddingBottom: px(0),
				paddingLeft: px(14),
				paddingRight: px(0),
				justifyContent: "flex-start",
				overflow: "hidden",
			},
			devices: { mobile: { right: sp("05"), bottom: sp("05") } },
		}),
	], {
		editorLabel: "Picture: linemen",
		attributes: [{ name: "data-halftone", value: "" }, { name: "data-hero-parallax", value: "" }],
		// Bottom-anchored behind the words. Drifts down only (site.css), so the bottom edge never shows a gap.
		style: { position: "absolute", left: px(0), right: px(0), bottom: px(0), zIndex: 0 },
		// On tablets and phones the picture stacks under the words instead, so nothing overlaps.
		devices: { tablet: { position: "relative", marginTop: sp("07") } },
	});

/** Laid out after greptile.com: the picture full width behind the words, drifting slower than the page (site.css). */
const hero = (ctx) => {
	const words = section("header", [
		flex("", [
			flex("", [
				heading(1, "Board of directors", "text-style-label", { style: { motion: intro() } }),
				// DRAFT
				text("Eleven districts, one board.", "", {
					style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, maxWidth: { value: 13, unit: "ch" }, motion: intro(120) },
				}),
			], { style: column("06") }),
			flex("", [
				// DRAFT
				text("Each district of our franchise area has a director on the board, so every member-consumer has a voice in the cooperative.", "text-style-lead", {
					style: { maxWidth: { value: 34, unit: "vw" } },
					devices: { tablet: { maxWidth: rem(38) } },
				}),
				flex("button-group", [
					button("Find your district", "#find-your-district", "button is-secondary", { iconSvg: ARROW_DOWN }),
				]),
			], { style: column("06", { motion: intro(300) }) }),
		], {
			style: { position: "relative", zIndex: 1, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: sp("08"), width: full },
			devices: { tablet: { flexDirection: "column", alignItems: "flex-start" } },
		}),
	], {
		padding: "padding-section-medium",
		extra: {
			style: {
				position: "relative",
				overflow: "hidden",
				// Tall enough that the picture starts below the words at any width (its height is 52vw).
				minHeight: { value: 100, unit: "vh" },
				gradient: {
					type: "linear",
					angle: 180,
					stops: [["brand-yellow", 0], ["brand-yellow", 40], ["brand-yellow-light", 100]].map(([id, at]) => ({ color: color(id), at })),
				},
			},
			devices: { tablet: { minHeight: px(0) } },
		},
	});
	return { ...words, children: [...words.children, crew(ctx)] };
};

const officers = (ctx) =>
	section("officers", [
		flex("", [
			heading(2, "Officers", "", { style: { ...statement, motion: rise } }),
			cards(OFFICERS.map(directorCard(ctx))),
		], { style: column("07") }),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface") } } });

const members = (ctx) =>
	section("members", [
		flex("", [
			heading(2, "Members", "", { style: { ...statement, motion: rise } }),
			cards([
				...MEMBERS.map(directorCard(ctx)),
				card("Joel V. de Guzman Jr.", "Ex-officio member", "General Manager", aboutManager(),
					ctx.image(GM_PHOTO, "Joel V. de Guzman Jr., General Manager of COTELCO"),
					{ media: { attributes: [{ name: "data-gm-portrait", value: "" }], style: { backgroundColor: color("surface-muted") } } }),
			]),
		], { style: column("07") }),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface") } } });

/** `data-town` pairs the row with its towns on the map: src/scripts/town-map.ts. */
const districtRow = ([number, area, towns, name]) =>
	flex("district_item", [
		flex("staff_card-content", [
			text(`District ${number}`, "text-style-label text-color-secondary"),
			heading(3, area, "heading-style-03"),
		]),
		text(name, "text-style-body-01"),
	], {
		htmlId: `district-${number.toLowerCase()}`,
		editorLabel: `District ${number}`,
		attributes: [{ name: "data-town", value: towns.join(" ") }],
	});

/** Towns with their district numbers. Kidapawan City holds two districts: COTELCO gives no border between them. */
const MAP_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_BOX.width} ${MAP_BOX.height}">${TOWNS.map(([, slug]) =>
	`<path id="town-${slug}" d="${TOWN_SHAPES[slug].d}" fill="#F2EEE4" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>`).join("")}${TOWNS.map(([name, slug]) => {
	const { x, y } = TOWN_SHAPES[slug];
	const numbers = DISTRICTS.filter(([, , towns]) => towns.includes(slug)).map(([number]) => number).join(" · ");
	return `<text x="${x}" y="${y - 20}" text-anchor="middle" dominant-baseline="middle" font-size="13" font-weight="600" fill="#15130E">${numbers}</text><text id="label-${slug}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="13" fill="#15130E">${name}</text>`;
}).join("")}</svg>`;

const districts = () =>
	section("districts", [
		grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
			flex("", [
				flex("section-header_component", [
					heading(2, "Find your district", "", { style: statement }),
					// DRAFT
					text("The eleven districts, their towns and the director who represents you.", "text-style-lead"),
				], { style: { motion: rise } }),
				flex("", DISTRICTS.map(districtRow), { style: column("01", { alignItems: "stretch", gap: px(0), width: full, motion: rise }) }),
			], { style: column("07", { minWidth: px(0) }) }),
			el("svg", "", { markup: MAP_MARKUP, title: "Map of COTELCO’s eleven districts in the twelve towns of its franchise area", size: 600 }, undefined, {
				editorLabel: "District map",
				attributes: [{ name: "data-town-map", value: "" }],
				style: { width: full, position: "sticky", top: px(112) },
				devices: { tablet: { position: "static" } },
			}),
		]),
	], { extra: { htmlId: "find-your-district" } });

const duties = () =>
	section("duties", [
		// DRAFT: the lead.
		principles("What the board does", "How member-consumers govern their own cooperative.", DUTIES),
	], { extra: { style: { backgroundColor: color("surface") } } });

const onSand = { states: { hover: { backgroundColor: color("brand-yellow-light") } } };
const more = () =>
	section("more", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [heading(2, "More about COTELCO")], { style: { motion: rise } }),
			grid("tile_grid column-span-3", { columns: 3, columnsTablet: 1 }, [
				{ ...tile("Our people", "Management staff", LINKS.management), ...onSand },
				{ ...tile("About us", "Company profile", LINKS.companyProfile), ...onSand },
				{ ...tile("A message", "GM’s Corner", LINKS.generalManagerCorner), ...onSand },
			], { attributes: [{ name: "data-profile-motion", value: "" }], style: { motion: rise } }),
		]),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });

export const boardOfDirectors = (ctx) => ({
	title: "Board of Directors",
	slug: "board-of-directors",
	layout: layout("board", [hero(ctx), officers(ctx), members(ctx), districts(), duties(), more()]),
});
