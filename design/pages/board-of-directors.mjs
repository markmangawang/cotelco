/**
 * /board-of-directors, in the About menu. Sister page of /management-staff: the same colour fade,
 * cards and principles, with the franchise map of /company-profile drawn by district.
 *
 * Names, positions, districts and portraits are COTELCO's, from
 * cotelco.com.ph/about-us-2/board-of-directors/ (portraits cropped square, 2022 and Aug 2024).
 * Lines marked DRAFT were written for this page: see the memory note `content-to-validate`.
 *
 * Code, as EmVB has no setting for it: the rows and the map lighting up together
 * (src/scripts/town-map.ts), the cards taking turns and the portrait's zoom (site.css).
 */
import { MAP_BOX, TOWN_SHAPES } from "../content/towns.mjs";
import { LINKS } from "../links.mjs";
import { box, color, el, flex, grid, heading, layout, px, rem, section, sp, text } from "../lib/nodes.mjs";
import { TOWNS } from "./company-profile.mjs";
import { tile } from "./home.mjs";
import { principles } from "./management-staff.mjs";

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
export const BOARD_PHOTOS = [...DISTRICTS.flatMap((district) => district[5] ?? []), NO_PHOTO, GM_PHOTO];

const OFFICERS = ["President", "Vice President", "Secretary", "Treasurer"]
	.map((position) => DISTRICTS.find((district) => district[4] === position));
const MEMBERS = DISTRICTS.filter(([, , , , position]) => position === "Member");

/** The first two from the company profile's text, reworded; the third is DRAFT. */
const DUTIES = [
	["Represents member-consumers", "Member-consumers are represented in the cooperative through the Board of Directors, whose members they elect."],
	["Makes the policies", "The board is the cooperative’s policy-making body."],
	["Works with management", "The General Manager sits on the board as ex-officio member. The management staff carries out the board’s policies and runs the cooperative day to day."],
];

// ---------- Cards ----------

/** Styled by the `staff_card` classes, which the management staff's cards share. */
const card = (name, position, area, href, image, { media, motion = rise } = {}) =>
	el("flexbox", "staff_card", { href }, [
		box("staff_card-media", [el("image", "staff_card-image", image)], media),
		flex("staff_card-content", [
			heading(3, name, "heading-style-03"),
			text(position, "text-style-body-01"),
			text(area, "text-style-body-01 text-color-secondary"),
		]),
	], { editorLabel: `Card: ${name}`, style: { motion } });

/** Leads to the director's district on the map. */
const directorCard = (ctx, motion) => ([number, area, , name, position, photo], i) =>
	card(name, position, `District ${number}, ${area}`, `#district-${number.toLowerCase()}`,
		photo ? ctx.image(photo, `${name}, ${position} of COTELCO’s Board of Directors`) : ctx.image(NO_PHOTO, `Photo of ${name} to come`),
		{ motion: motion?.(i) });

const cards = (children) =>
	grid("", { columns: 4, columnsTablet: 3, columnsMobile: 1 }, children, {
		attributes: [{ name: "data-staff-grid", value: "4" }],
		style: { width: full, gap: sp("06"), alignItems: "stretch" },
	});

// ---------- Sections ----------

const hero = (ctx) =>
	section("header", [
		flex("", [
			flex("", [
				heading(1, "Board of directors", "text-style-label", { style: { motion: intro() } }),
				// DRAFT
				text("Eleven districts, one board.", "", {
					style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, motion: intro(120) },
				}),
				// DRAFT
				text("Each district of our franchise area has a director on the board, so every member-consumer has a voice in the cooperative.", "text-style-lead", {
					style: { maxWidth: rem(44), motion: intro(300) },
				}),
			], { style: column("06", { alignItems: "center", textAlign: "center" }) }),
			flex("", [
				heading(2, "Officers", "", { style: { ...statement, motion: intro(450) } }),
				cards(OFFICERS.map(directorCard(ctx, (i) => intro(500 + i * 100)))),
			], { style: column("07", { width: full }) }),
		], { style: column("10", { alignItems: "center", width: full }) }),
	], {
		extra: {
			style: {
				gradient: {
					type: "linear",
					angle: 180,
					stops: [["brand-yellow", 0], ["brand-yellow", 12], ["brand-yellow-light", 60], ["surface", 100]].map(([id, at]) => ({ color: color(id), at })),
				},
			},
		},
	});

const members = (ctx) =>
	section("members", [
		flex("", [
			heading(2, "Members", "", { style: { ...statement, motion: rise } }),
			cards([
				...MEMBERS.map(directorCard(ctx)),
				card("Joel V. de Guzman Jr.", "Ex-officio member", "General Manager", LINKS.generalManagerCorner,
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
	]);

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
	layout: layout("board", [hero(ctx), members(ctx), districts(), duties(), more()]),
});
