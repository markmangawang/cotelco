/**
 * /company-profile, the first About page. Its sections follow chesapeakeplywood.com/about: photo
 * hero, story, principles (their "The Spark"), timeline ("Built to deliver"), news, statement band,
 * area (their partners), governance (their careers), quote ("Setting the standard"), contact.
 * Their reviews section is left out: COTELCO has no testimonials.
 *
 * The words are COTELCO's, from cotelco.com.ph/about-us-2/company-profile/, lightly edited for
 * grammar. Lines marked DRAFT were written for this page and wait for COTELCO's check: see the
 * memory note `content-to-validate`.
 *
 * Done in code, because EmVB has no setting for them (public/styles/site.css and src/scripts/):
 * the dimming of the other principles on hover, the pinned timeline, and the map lighting up with
 * the town tiles. Everything else, the quote's scroll effect included, is EmVB's own.
 */
import { NEWS_FILTER } from "../content/posts.mjs";
import { MAP_BOX, POWER_LINES, TOWN_SHAPES } from "../content/towns.mjs";
import { CONTACT, LINKS } from "../links.mjs";
import { SQUARE } from "../lib/icons.mjs";
import {
	box, button, color, el, flex, grid, heading, layout, line, link, px, rem, section, sp, split, text, tile,
} from "../lib/nodes.mjs";

const fs = (id) => ({ var: id, from: "fontSize" });
const column = (gap, extra = {}) => ({ flexDirection: "column", alignItems: "flex-start", gap: sp(gap), ...extra });
/** 80px navbar plus a gap. */
const sticky = { position: "sticky", top: px(112) };
const band = (id) => ({ style: { backgroundColor: color(id) } });
const photo = (props, style = {}, extra = {}) =>
	el("image", "", props, undefined, {
		...extra,
		style: { width: { value: 100, unit: "%" }, height: "auto", objectFit: "cover", ...style },
	});
/** A small square before a label: yellow marks the main office. */
const marker = (squareColor = "brand-yellow") =>
	el("svg", "", { markup: SQUARE, decorative: true, size: 12 }, undefined, {
		style: { color: color(squareColor), flexShrink: 0 },
	});
const paragraphs = (items) => items.map((value) => text(value, "text-rich-text"));
const statementType = { fontSize: fs("fluid-heading-05"), fontWeight: 300, lineHeight: 1.18 };
/** Rises into place as it scrolls into view. Side-by-side items take turns: see site.css. */
const rise = { entrance: { type: "fade-up", duration: 400, trigger: "view" } };
/** Plays once when the page opens, `delay` ms after it: the hero's lines one after another. */
const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });
/** Adds a rise to an element built elsewhere. */
const rising = (node) => ({ ...node, style: { ...node.style, motion: rise } });
/** A white tile on a sand band turns pale yellow, not sand, so the hover shows. */
const onSand = { states: { hover: { backgroundColor: color("brand-yellow-light") } } };
/** Hook for this page's own motion in site.css. On a div or grid. (`data-page` is reserved by EmVB forms.) */
const hook = { attributes: [{ name: "data-profile-motion", value: "" }] };

// ---------- Content ----------

const STORY = [
	"May 16, 1972 marked the inception of the Cotabato Electric Cooperative, Inc. (COTELCO) to spearhead the rural electrification program in the Province of Cotabato, by virtue of Republic Act No. 6038, with Mr. Eduardo Alparaque as board of incorporators.",
	"On June 15, 1978, COTELCO took over the old facilities of the then Kidapawan Electric Light and Pres. Roxas, and petitioned the National Electrification Administration (NEA) for their inclusion in the cooperative’s franchise area.",
	"A non-stock and non-profit electric distribution utility, COTELCO serves the mission of providing an efficient, reliable, affordable and adequate supply of electricity to its member-consumers on an area coverage basis.",
];

export const VALUES = [
	["Member-consumer focus", "Our focus is on complete member-consumer satisfaction. COTELCO aims at delivering services of exceptional quality, cost-effectively and in the least time."],
	["Teamwork", "The most important relationship to develop is between the cooperative and organizations that are as committed to quality service as we are."],
	["Honesty and integrity", "A member-consumer friendly environment with strong ethics and values. We act righteously, morally and legally, and uphold the simple truth that honesty is the best policy."],
];

/** Year | title | text. 1998 is DRAFT: Kidapawan's cityhood is not from COTELCO. */
const MILESTONES = [
	["1972", "COTELCO is founded", "On May 16, the cooperative is formed to spearhead rural electrification in the Province of Cotabato, by virtue of Republic Act No. 6038."],
	["1978", "Kidapawan and Pres. Roxas join", "On June 15, COTELCO takes over the old facilities of the Kidapawan Electric Light and Pres. Roxas, and petitions NEA to add them to its franchise area."],
	["1998", "Kidapawan becomes a city", "The franchise area now covers eleven municipalities and one city of the Province of Cotabato."],
	["Today", "Twelve towns, five offices", "The main office in Matalam and outlying offices in Kabacan, Mlang, Antipas and Kidapawan City, with service centers for member-consumers elsewhere."],
];

/** Town | its shape in towns.mjs | office there, if any. Alphabetical, so a town is easy to find. */
export const TOWNS = [
	["Antipas", "antipas", "Outlying office"],
	["Arakan", "arakan"],
	["Banisilan", "banisilan"],
	["Carmen", "carmen"],
	["Kabacan", "kabacan", "Outlying office"],
	["Kidapawan City", "kidapawan", "Outlying office"],
	["Magpet", "magpet"],
	["Makilala", "makilala"],
	["Matalam", "matalam", "Main office"],
	["Mlang", "mlang", "Outlying office"],
	["Pres. Roxas", "pres-roxas"],
	["Tulunan", "tulunan"],
];

// ---------- Sections ----------

/** The team photo across the page under a dark scrim, the title over it. */
const header = (ctx) =>
	el("container", "", { tag: "section" }, [
		box("padding-global", [
			flex("container-large", [
				grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
					// The page's name is the H1, for search engines; the statement beside it is larger.
					heading(1, "Company profile", "text-style-label", { style: { color: color("text-inverse-muted"), motion: intro() } }),
					flex("column-span-3", [
						// DRAFT: a headline written for this page from COTELCO's history.
						text("Powering the countryside of Cotabato since 1972.", "", {
							style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, color: color("text-inverse"), maxWidth: rem(56), motion: intro(120) },
						}),
						text("A non-stock, non-profit electric cooperative serving eleven municipalities and one city of the Province of Cotabato.", "text-style-lead", {
							style: { color: color("text-inverse-muted"), motion: intro(300) },
						}),
						// Drifts up and fades as the hero scrolls away.
					], { style: column("06", { motion: { scroll: { effects: [{ type: "move-y", from: 0, to: -80 }, { type: "fade", from: 100, to: 0 }], range: "exit" } } }) }),
				], { style: { alignItems: "flex-start" } }),
			], { style: { flexDirection: "column", justifyContent: "flex-start", minHeight: { value: 78, unit: "vh" }, paddingTop: sp("12"), paddingBottom: sp("10") } }),
		]),
	], {
		editorLabel: "Section: header",
		// To change the photo: select this section, then Style > Background.
		style: {
			backgroundImage: ctx.url("company-profile-team.jpg"),
			backgroundSize: "cover",
			backgroundPosition: "center",
			backgroundColor: color("surface-inverse"),
			overlay: {
				gradient: {
					type: "linear",
					angle: 0,
					stops: [
						{ color: "#15130EE6", at: 0 },
						{ color: "#15130E99", at: 45 },
						{ color: "#15130E40", at: 100 },
					],
				},
			},
		},
	});

/** Label on the left, a statement beside it; then a photo that stays beside the story. */
const story = (ctx) =>
	section("story", [
		flex("", [
			grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
				heading(2, "Who we are", "text-style-label text-color-secondary", { style: { motion: rise } }),
				text("Harnessing the economic potential of the countryside as a nucleus of the country’s growth and development.", "column-span-3", {
					style: { ...statementType, maxWidth: rem(52), motion: rise },
				}),
			]),
			grid("layout_grid", { columns: 3, columnsTablet: 1 }, [
				// The box is sticky, not the image, so the caption travels with it.
				box("", [
					photo({
						...ctx.image("households.jpg", "COTELCO staff with residents at the switch-on in barangay Simone, Kabacan"),
						caption: "Twenty households in barangay Simone, Kabacan, switched on under the Sitio Electrification Program.",
					}, { aspectRatio: "4/5" }, { devices: { tablet: { aspectRatio: "4/3" } } }),
				], { editorLabel: "Sticky photo", style: { ...sticky, alignSelf: "flex-start", minWidth: px(0), motion: rise }, devices: { tablet: { position: "static" } } }),
				flex("column-span-2", [
					...paragraphs(STORY).map(rising),
					photo(ctx.image("power-lines-2.jpg", "High-voltage power lines at sunset"), { aspectRatio: "16/9", marginTop: sp("07"), motion: rise }),
				], { style: column("06", { maxWidth: rem(48), marginTop: "auto", marginRight: "auto", marginBottom: "auto", marginLeft: "auto" }) }),
			], { style: { justifyContent: "space-around" } }),
		], { style: column("10", { alignItems: "stretch" }) }),
	]);

const valueItem = ([title, body]) =>
	flex("", [
		flex("", [marker(), heading(4, title)], { style: { flexDirection: "row", alignItems: "center", gap: sp("04") } }),
		text(body, "text-color-secondary"),
	], { style: column("03") });

/** A large title, and the words beside it under a line. site.css dims the other rows on hover. */
const spark = (title, body, more = []) =>
	grid("", { columns: 2, columnsTablet: 1 }, [
		// The parts rise, not the row: the row's own opacity is the hover dimming in site.css.
		heading(3, title, "", { style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, motion: rise } }),
		flex("", [text(body, "text-style-lead"), ...more], {
			style: column("07", { paddingTop: sp("05"), minWidth: px(0), motion: rise }),
		}),
	], {
		editorLabel: `Principle: ${title}`,
		attributes: [{ name: "data-spark-row", value: "" }],
		style: { gap: sp("07"), alignItems: "flex-start", paddingTop: sp("09"), paddingBottom: sp("09") },
		devices: { tablet: { gap: sp("05"), paddingTop: sp("07"), paddingBottom: sp("07") } },
	});

const principles = () =>
	section("principles", [
		heading(2, "Principles and values", "text-style-label text-color-secondary", {
			style: { ...line("Bottom"), paddingBottom: sp("05"), motion: rise },
		}),
		box("", [
			spark("Vision", "To be recognized as one of the highest achievers among electric service providers by 2023 and beyond."),
			spark("Mission", "To consistently deliver an exemplary performance in providing adequate, competitive and reliable electric service towards consumer satisfaction."),
			spark("Core values", "Upholding the value of truthfulness in everything we do and being open to scrutiny.", VALUES.map(valueItem)),
		], { attributes: [{ name: "data-spark", value: "" }] }),
	], { extra: { htmlId: "principles", ...band("surface") } });

const yearLink = ([year]) =>
	link(year, `#milestone-${year.toLowerCase()}`, "", {
		style: { fontSize: fs("fluid-heading-03"), color: color("text-secondary"), textDecoration: "none", paddingTop: sp("06") },
	});

const milestonePanel = ([year, title, body]) =>
	grid("", { columns: 3, columnsTablet: 1 }, [
		text(year, "", { style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1 } }),
		flex("column-span-2", [heading(3, title, "heading-style-03"), text(body, "text-style-lead text-color-secondary")], {
			style: column("04"),
		}),
	], {
		htmlId: `milestone-${year.toLowerCase()}`,
		editorLabel: `Milestone: ${year}`,
		style: { gap: sp("07"), alignItems: "flex-start", paddingTop: sp("08"), paddingBottom: sp("08") },
		devices: { tablet: { gap: sp("05") } },
	});

/**
 * Title, a ruler of years, then the milestones. src/scripts/connection-steps.ts pins it and shows
 * one milestone at a time while the page scrolls; without it they are a list.
 */
const milestones = () =>
	section("milestones", [
		box("", [
			flex("", [
				flex("section-header_component", [
					heading(2, "Milestones"),
					text("More than five decades of bringing electricity to Cotabato.", "text-style-lead"),
				], { style: { motion: rise } }),
				el("container", "", { tag: "nav" }, MILESTONES.map(yearLink), {
					editorLabel: "Years",
					attributes: [{ name: "aria-label", value: "Milestones" }],
					// site.css lays the years out in a row: a container has no flex setting.
					style: line("Top"),
				}),
				box("", MILESTONES.map(milestonePanel), { editorLabel: "Milestones", style: { minWidth: px(0) } }),
			], { editorLabel: "Pinned area", style: column("07", { alignItems: "stretch" }) }),
		], { editorLabel: "Timeline", attributes: [{ name: "data-timeline", value: "" }] }),
	], { extra: { htmlId: "milestones" } });

/**
 * The news card is drawn here rather than taken from the Loop item part: that part's category link
 * is filled by site code that runs on theme templates only, not on EmVB pages.
 */
const news = () =>
	section("news", [
		split("News & Events", [link("All news", LINKS.news, "text-style-link")], [box("", [
			el("loop", "news_list", {
				collection: "posts",
				filter: NEWS_FILTER,
				limit: 3,
				display: "grid",
				columns: 3,
				permalink: "/posts/{slug}",
			}, [
				flex("news_card", [
					box("news_card-media", [el("post-image", "news_card-image", { decorative: true, width: 1000 })]),
					flex("news_card-content", [
						el("post-title", "news_card-title", { level: 3, linkToPost: true }),
						flex("news_card-meta", [el("post-date", "text-style-label text-color-secondary", { format: "medium" })]),
					]),
				], { ...onSand, style: { motion: rise } }),
				el("loop-empty", "", {}, [text("No news yet.")]),
			]),
		], hook)]),
	], { padding: "padding-section-medium", extra: band("surface-muted") });

/** Yellow is a surface with ink on it, never text: see site-styles.mjs. */
const promise = () =>
	section("promise", [
		grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
			heading(2, "Distinctive quality. Unparalleled member-consumer service.", "", { style: { ...statementType, motion: rise } }),
			text("Our employees, partners in our success, make our mission statement come alive in the way they work with every member-consumer. With the entire staff of COTELCO taking part in making this vision real, we are headed for even greater success.", "text-style-lead", {
				style: { alignSelf: "flex-end", motion: rise },
			}),
		]),
	], { extra: band("brand-yellow") });

/** `data-town` pairs the tile with its shape on the map: src/scripts/town-map.ts. */
const town = ([name, slug, office]) =>
	flex("", [
		text(name, "heading-style-03"),
		office && flex("text-style-label text-color-secondary", [marker(office === "Main office" ? "brand-yellow" : "text-secondary"), text(office)], {
			style: { flexDirection: "row", alignItems: "center", gap: sp("03") },
		}),
	], {
		attributes: [{ name: "data-town", value: slug }],
		style: column("03", { justifyContent: "flex-start", minHeight: px(88), paddingTop: sp("05"), paddingBottom: sp("05"), paddingLeft: sp("05"), paddingRight: sp("05"), backgroundColor: color("surface") }),
	});

/** A tower every TOWER_GAP units along each power line (POWER_LINES is M/L only). */
const TOWER_GAP = 52;
const towers = POWER_LINES.split("M").filter(Boolean).flatMap((line) => {
	const points = line.split("L").map((pair) => pair.split(" ").map(Number));
	const spots = [];
	let next = TOWER_GAP / 2;
	let walked = 0;
	for (let i = 1; i < points.length; i++) {
		const [[x1, y1], [x2, y2]] = [points[i - 1], points[i]];
		const length = Math.hypot(x2 - x1, y2 - y1);
		for (; next <= walked + length; next += TOWER_GAP) {
			const t = (next - walked) / length;
			spots.push([Math.round(x1 + (x2 - x1) * t), Math.round(y1 + (y2 - y1) * t)]);
		}
		walked += length;
	}
	return spots;
}).filter(([x, y], i, all) => all.slice(0, i).every(([a, b]) => Math.hypot(a - x, b - y) > 16)); // no two on top of each other
const OFFICES = Object.fromEntries(TOWNS.filter(([, , office]) => office).map(([, slug, office]) => [slug, office]));
/** A square above the town's name: yellow with an ink ring for the main office, ink for the others. */
const officeMark = (slug, x, y) =>
	OFFICES[slug] ? `<rect x="${x - 4}" y="${y - 19}" width="8" height="8" fill="${OFFICES[slug] === "Main office" ? "#FEBE00" : "#15130E"}" stroke="#15130E" stroke-width="1"/>` : "";

/**
 * Towns, the main power lines with towers along them, then the names (with office marks) on top,
 * and a key in the empty corner. The tower is drawn once and reused: EmVB keeps `#tower` working.
 */
const MAP_MARKUP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_BOX.width} ${MAP_BOX.height}"><defs><g id="tower"><path d="M0-8l-4 16m4-16l4 16m-11-12h14m-12 5h10m-8 0l5 6m0-6l-5 6" fill="none" stroke="#F2EEE4" stroke-width="3.5" stroke-linecap="round"/><path d="M0-8l-4 16m4-16l4 16m-11-12h14m-12 5h10m-8 0l5 6m0-6l-5 6" fill="none" stroke="#15130E" stroke-width="1.1" stroke-linecap="round"/></g></defs>${TOWNS.map(([, slug]) =>
	`<path id="town-${slug}" d="${TOWN_SHAPES[slug].d}" fill="#F2EEE4" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>`).join("")}<g id="power-lines" fill="none" stroke="#5C574C" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">${POWER_LINES.split("M").filter(Boolean).map((d) => `<path d="M${d}"/>`).join("")}</g>${towers.map(([x, y]) => `<use href="#tower" x="${x}" y="${y}"/>`).join("")}${TOWNS.map(([name, slug]) => {
	const { x, y } = TOWN_SHAPES[slug];
	return `${officeMark(slug, x, y)}<text id="label-${slug}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="13" fill="#15130E">${name}</text>`;
}).join("")}<rect x="21" y="665" width="8" height="8" fill="#FEBE00" stroke="#15130E" stroke-width="1"/><text x="40" y="669" dominant-baseline="middle" font-size="12" fill="#5C574C">Main office</text><rect x="21" y="686" width="8" height="8" fill="#15130E"/><text x="40" y="690" dominant-baseline="middle" font-size="12" fill="#5C574C">Outlying office</text><path d="M12 712h22" stroke="#5C574C" stroke-width="1.25"/><use href="#tower" x="23" y="712"/><text x="40" y="712" dominant-baseline="middle" font-size="12" fill="#5C574C">Main power lines</text></svg>`;

/** The towns stay in view beside the map. */
const area = (ctx) =>
	section("area", [
		grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
			flex("", [
				flex("section-header_component", [
					heading(2, "Franchise area"),
					text("Eleven municipalities and one city of the Province of Cotabato.", "text-style-lead"),
				], { style: { motion: rise } }),
				// The grid rises as one: its lines are its own background, which single tiles would uncover.
				grid("tile_grid", { columns: 3, columnsTablet: 3, columnsMobile: 2 }, TOWNS.map(town), {
					style: { width: { value: 100, unit: "%" }, borderWidth: px(1), borderStyle: "solid", borderColor: color("border"), motion: rise },
				}),
				button("Find a payment office", LINKS.offices, "button is-tertiary"),
			], { style: column("07", { ...sticky, minWidth: px(0) }), devices: { tablet: { position: "static" } } }),
			flex("", [
				el("svg", "", { markup: MAP_MARKUP, title: "Map of COTELCO’s franchise area: the twelve towns of the Province of Cotabato it serves", size: 600 }, undefined, {
					editorLabel: "Franchise map",
					attributes: [{ name: "data-town-map", value: "" }],
					style: { width: { value: 100, unit: "%" } },
				}),
				flex("", [
					// town-map.ts opens the map in a dialog; without it the link opens the picture.
					link("See the detailed system map", ctx.url("system-map.jpg"), "text-style-link", {
						attributes: [{ name: "data-map-dialog", value: "" }],
					}),
				], { style: { flexDirection: "row", flexWrap: "wrap", gap: px(16), justifyContent: "center", width: { value: 100, unit: "%" } } }),
			], { style: column("05", { minWidth: px(0) }) }),
		]),
	]);

const governance = (ctx) =>
	section("governance", [
		grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
			// DRAFT: a stand-in until COTELCO sends a photo of the board.
			photo(ctx.image("placeholder.png", "Photo of the Board of Directors to come"), { aspectRatio: "4/3", motion: rise }),
			flex("", [
				flex("section-header_component", [
					heading(2, "Governed by its member-consumers"),
				]),
				...paragraphs([
					"Member-consumers are represented in the cooperative through the Board of Directors. Its members are elected in each municipality, and the board is the cooperative’s policy-making body.",
					// DRAFT
					"The management staff carries out the board’s policies and runs the cooperative day to day.",
				]),
				flex("button-group", [
					button("Meet the board of directors", LINKS.board),
					button("See the management staff", LINKS.management, "button is-tertiary"),
				]),
			], { style: column("06", { alignSelf: "center", minWidth: px(0), motion: rise }) }),
		]),
	], { extra: band("surface") });

/** Each line comes into focus as it scrolls up the screen: EmVB's scroll motion, made slower in site.css. */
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

/** Yellow words on night blue: the one place yellow is text, as it is on a dark colour. */
const quote = () =>
	section("quote", [
		flex("", [
			flex("", [focusLine("“Total electrification"), focusLine("of the countryside.”")], { style: column("01") }),
			flex("text-style-label", [marker(), text("COTELCO’s guiding principle")], {
				style: { flexDirection: "row", alignItems: "center", gap: sp("03"), color: color("text-inverse-muted"), motion: rise },
			}),
		], { style: column("07") }),
	], { extra: band("surface-night") });

const contactLine = (label, { label: value, href }) =>
	flex("", [text(label, "text-style-label text-color-secondary"), link(value, href, "text-style-link")], {
		style: { flexDirection: "column", alignItems: "flex-start", gap: sp("02") },
	});

const contact = () =>
	section("contact", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [
				heading(2, "Get in touch"),
				text("Our hotline is open 24 hours a day."),
			], { style: { motion: rise } }),
			flex("column-span-3", [
				flex("", [
					text("Hotline, 24/7", "text-style-label text-color-secondary"),
					link(CONTACT.mobile.label, CONTACT.mobile.href, "", {
						style: { ...statementType, color: color("text-primary"), textDecoration: "none" },
						states: { hover: { color: color("brand-yellow-dark") } },
					}),
				], { style: column("03", { motion: rise }) }),
				grid("", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
					contactLine("Telephone", CONTACT.landline),
					contactLine("Telephone", CONTACT.landline2),
					contactLine("Email", CONTACT.email),
					flex("", [text("Main office", "text-style-label text-color-secondary"), text(CONTACT.address)], {
						style: { flexDirection: "column", gap: sp("02") },
					}),
				], { style: { gap: sp("06"), width: { value: 100, unit: "%" }, motion: rise } }),
				grid("tile_grid", { columns: 3, columnsTablet: 1 }, [
					{ ...tile("New connection", "Apply for a connection", LINKS.newConnection), ...onSand },
					{ ...tile("Pay your bill", "Find a payment office", LINKS.offices), ...onSand },
					{ ...tile("No power?", "Report an interruption", LINKS.interruptions), ...onSand },
				], { ...hook, style: { width: { value: 100, unit: "%" }, motion: rise } }),
			], { style: column("09") }),
		]),
	], { extra: band("surface-muted") });

export const companyProfile = (ctx) => ({
	title: "Company Profile",
	slug: "company-profile",
	layout: layout("company", [
		header(ctx),
		story(ctx),
		principles(),
		milestones(),
		news(),
		promise(),
		area(ctx),
		governance(ctx),
		quote(),
		contact(),
	]),
});
