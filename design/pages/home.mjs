import { NEWS_CATEGORIES } from "../content/posts.mjs";
import { CONTACT, LINKS } from "../links.mjs";
import { ARROW_DOWN, ARROW_RIGHT, CIRCLE_DASH, SQUARE } from "../lib/icons.mjs";
import { LINE_ART } from "../lib/line-art.mjs";
import {
	art, box, button, color, el, flex, fromPost, grid, heading, icon, layout, line, link, px, rem, section, sp, split,
	text,
} from "../lib/nodes.mjs";

/** Drawing | short name for the progress list | Filipino | English */
const CONNECTION_STEPS = [
	["seminar", "Attend the seminar", "Pagdalo sa Pre-membership Education Seminar o PMES", "PMES attendance"],
	["electrician", "Hire an electrician", "Pagkuha ng elektrisyan", "Hiring of electrician"],
	["estimate", "Estimate the wiring", "Pagtantiya sa mga materyales para sa “house wiring”", "House wiring estimate by an accredited electrician"],
	["materials", "Buy the materials", "Pagbili sa mga materyales", "Material purchase"],
	["installation", "Install the wiring", "Paglagay ng mga nabiling materyales", "Installation"],
	["documents", "Submit first papers", "Paunang pagpasa ng mga dokumentong kakailanganin sa pagsisiyasat ng COTELCO inspectors", "Submission of initial requirements for inspection"],
	["inspection", "Have it inspected", "Pagsisiyasat ng mga COTELCO inspectors", "Inspection by COTELCO inspectors"],
	["final", "Submit final papers", "Pinal na pagpasa ng mga dokumentong kakailanganin sakaling makapasa sa pagsisiyasat", "Final submission of documentary requirements"],
	["payment", "Pay the fees", "Pagbayad", "Payment"],
	["meter", "Get wire and meter", "Pagkuha ng service drop wire at kWh meter", "Withdrawal of service drop wire and kWh meter"],
	["connected", "Get connected", "Pagpapailaw", "Connection and energization"],
];

/** Area | collection office | sub-offices */
const OFFICES = [
	"Main|Matalam (main)|–",
	"Area 1|Kabacan|Carmen, Banisilan",
	"Area 2|Mlang|Tulunan",
	"Area 3|Kidapawan|Makilala, Magpet",
	"Area 4|Antipas|Roxas, Arakan",
];

/**
 * One panel per office; `office` is its name in the table. `map` is what Google Maps looks for, or a
 * place. COTELCO publishes an address and numbers for the main office only: the others come from
 * Google Maps and OpenStreetMap (Kidapawan). Google has two COTELCO places in Antipas: the map shows
 * both. Where it has no office, or only a substation, the map shows the town.
 */
const HOTLINE = ["Hotline, 24/7", CONTACT.mobile];
const town = (office, name = office) => ({
	office,
	name: `${name} sub-office`,
	address: `${name}, Cotabato`,
	note: "The map shows the town. Call the hotline for directions to the office.",
	map: { address: `${name}, Cotabato`, zoom: 14 },
});
const OFFICE_PANELS = [
	{
		office: "Matalam (main)",
		name: "Matalam main office",
		address: CONTACT.address,
		contacts: [HOTLINE, ["Telephone", CONTACT.landline], ["Telephone", CONTACT.landline2], ["Email", CONTACT.email]],
		map: { address: "COTELCO Main Office, Matalam, Cotabato" },
	},
	{
		office: "Kabacan",
		name: "Kabacan collection office",
		address: "Davao–Cotabato Road, Kabacan, Cotabato",
		map: { address: "COTELCO Kabacan Area Office" },
	},
	town("Carmen"),
	{
		office: "Banisilan",
		name: "Banisilan sub-office",
		address: "Poblacion, Banisilan, Cotabato",
		map: { address: "COTELCO Banisilan, Cotabato" },
	},
	{
		office: "Mlang",
		name: "Mlang collection office",
		address: "National Highway, Mlang, Cotabato",
		map: { address: "COTELCO Mlang, Cotabato" },
	},
	town("Tulunan"),
	{
		office: "Kidapawan",
		name: "Kidapawan collection office",
		address: "Labastida Street, Kidapawan City, Cotabato",
		map: { address: "COTELCO Kidapawan", lat: 7.0105377, lng: 125.0894132, zoom: 17 },
	},
	town("Makilala"),
	{
		office: "Magpet",
		name: "Magpet sub-office",
		address: "Magpet, Cotabato",
		map: { address: "COTELCO Magpet, Cotabato" },
	},
	{
		office: "Antipas",
		name: "Antipas collection office",
		address: "Antipas, Cotabato",
		map: { address: "COTELCO Antipas, Cotabato" },
	},
	{
		office: "Roxas",
		name: "President Roxas sub-office",
		address: "Poblacion, President Roxas, Cotabato",
		map: { address: "COTELCO President Roxas, Cotabato" },
	},
	town("Arakan"),
];

// ---------- Sticky list beside rows (News & Events) ----------

const colors = { motion: { transition: { duration: 110, easing: "ease-out", property: "colors" } } };

const listLink = (href, label, squareColor, detail) =>
	grid("", { columns: 2, columnTracks: ["0.75rem", "1fr"], href }, [
		el("svg", "", { markup: SQUARE, decorative: true, size: 12 }, undefined, {
			style: { color: color(squareColor), paddingTop: px(6) },
		}),
		flex("", [text(label), detail], {
			style: { flexDirection: "column", gap: sp("02"), minWidth: px(0) },
		}),
	], {
		style: {
			gap: sp("04"),
			paddingTop: sp("04"),
			paddingBottom: sp("04"),
			paddingLeft: sp("06"),
			// Narrower, so the longest label stays on one line when it turns bold.
			paddingRight: sp("04"),
			color: color("text-secondary"),
			textDecoration: "none",
			...colors,
		},
		states: { hover: { backgroundColor: color("surface-muted"), color: color("text-primary") } },
	});

const rowText = (content) =>
	flex("", content, {
		style: {
			flexDirection: "column",
			alignItems: "flex-start",
			gap: sp("06"),
			minWidth: px(0),
			paddingTop: sp("08"),
			paddingBottom: sp("08"),
			paddingLeft: sp("08"),
			paddingRight: sp("08"),
		},
		devices: {
			mobile: {
				paddingTop: sp("07"),
				paddingBottom: sp("07"),
				paddingLeft: sp("05"),
				paddingRight: sp("05"),
			},
		},
	});

/** To change the colours: select this box, then Style > Background > Gradient. */
const panelExtra = (label, gradient) => ({
	editorLabel: `Art: ${label}`,
	style: {
		minHeight: rem(34),
		gradient: {
			type: "linear",
			angle: 115,
			stops: gradient.map(([id, at]) => ({ color: color(id), at })),
		},
	},
});

/** The open row is marked by src/scripts/news-latest.ts. */
const stickyList = (label, links, rows) =>
	grid("news-latest_component", { columns: 2, columnTracks: ["17rem", "1fr"], columnTracksTablet: ["1fr"] }, [
		el("container", "", { tag: "nav" }, [
			box("", links, {
				editorLabel: "Sticky list",
				// 80px: the navbar.
				style: { position: "sticky", top: px(80), paddingTop: sp("06"), paddingBottom: sp("06") },
			}),
		], {
			attributes: [{ name: "aria-label", value: label }],
			hiddenOn: ["tablet", "mobile"],
			style: line("Right"),
		}),
		box("", rows, { style: { minWidth: px(0) } }),
	], {
		style: {
			gap: px(0),
			marginTop: sp("09"),
			borderWidth: px(1),
			borderStyle: "solid",
			borderColor: color("border"),
		},
	});

// ---------- Sections ----------

export const tile = (label, value, href, arrow = ARROW_RIGHT) =>
	el("flexbox", "tile_link", { href }, [
		text(label, "text-style-label text-color-secondary"),
		flex("tile_value", [text(value, "heading-style-03"), icon(arrow)]),
	]);

const hero = (ctx) =>
	el(
		"container",
		"section_hero",
		{ tag: "section" },
		[
			box("padding-global", [
				box("container-large", [
					flex("hero_component", [
						flex("hero_content", [
							heading(1, "Making tomorrow brighter for you today", "hero_heading"),
							text("COTELCO brings electricity to homes, farms and businesses across Cotabato province.", "text-style-lead"),
							flex("button-group", [
								button("Apply for a connection", LINKS.newConnection),
								button("Find a payment office", LINKS.services, "button is-tertiary", { iconSvg: ARROW_DOWN }),
							]),
						]),
						flex("hero_footer", [
							// Shown and wired up by src/scripts/hero-video.ts; without JavaScript it does nothing.
							button("Pause video", undefined, "hero_video-toggle", {}, {
								htmlId: "hero-video-toggle",
								attributes: [{ name: "data-video-toggle", value: "" }],
							}),
							grid("tile_grid", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
								tile("Service hotline, 24/7", CONTACT.mobile.label, CONTACT.mobile.href),
								tile("October 2026 rate change", "+₱0.2933 per kWh", LINKS.rates, ARROW_DOWN),
								tile("Power interruptions", "See advisories", LINKS.advisories),
								tile("Main office, Matalam", "Contact us", LINKS.contact),
							]),
						]),
					]),
				]),
			]),
		],
		{
			editorLabel: "Section: hero",
			// To change the video: select this section, then Style > Background > Video.
			style: {
				backgroundVideo: ctx.url("hero-farmland.mp4"),
				backgroundImage: ctx.url("hero-farmland-poster.jpg"),
			},
		},
	);

const pad = (y, x) => ({ paddingTop: sp(y), paddingBottom: sp(y), paddingLeft: sp(x), paddingRight: sp(x) });

/** Carbon's vertical progress indicator; a row of icons on tablets and phones. */
const stepLink = ([, name], i) =>
	flex("", [
		el("svg", "", { markup: CIRCLE_DASH, decorative: true, size: 16 }),
		// On tablets and phones only screen readers get the name, so the link still has one.
		text(name, "", {
			devices: { tablet: { position: "absolute", width: px(1), height: px(1), overflow: "hidden" } },
		}),
	], {
		props: { href: `#connection-step-${i + 1}` },
		style: {
			position: "relative",
			flexDirection: "row",
			alignItems: "center",
			gap: sp("04"),
			...pad("03", "02"),
			color: color("text-secondary"),
			textDecoration: "none",
			...colors,
		},
		states: { hover: { color: color("text-primary") } },
		devices: {
			tablet: {
				justifyContent: "center",
				flexGrow: 1,
				...pad("05", "01"),
			},
		},
	});

const stepCard = ([drawing, name, filipino, english], i) =>
	grid("", { columns: 2, columnsTablet: 1 }, [
		flex("", [
			text(`Step ${i + 1} of ${CONNECTION_STEPS.length}`, "text-style-label text-color-secondary"),
			flex("", [
				heading(4, filipino, "text-style-lead"),
				text(english, "text-color-secondary"),
			], { style: { flexDirection: "column", gap: sp("05") } }),
		], {
			style: {
				flexDirection: "column",
				justifyContent: "space-between",
				gap: sp("05"),
				minWidth: px(0),
				...pad("08", "08"),
			},
			devices: { tablet: { justifyContent: "flex-start", ...pad("06", "06") }, mobile: pad("05", "05") },
		}),
		// To change a drawing: select the SVG in this box, then Content > Markup.
		flex("", [el("svg", "", { markup: LINE_ART[drawing], decorative: true, size: 600 })], {
			editorLabel: `Drawing: ${name}`,
			style: {
				alignItems: "center",
				justifyContent: "center",
				minWidth: px(0),
				minHeight: px(0),
				...pad("05", "05"),
				backgroundColor: color("surface-muted"),
				color: color("text-primary"),
			},
			devices: { tablet: { order: -1 } },
		}),
	], {
		htmlId: `connection-step-${i + 1}`,
		editorLabel: `Step ${i + 1}: ${name}`,
		style: {
			gap: px(0),
			borderWidth: px(1),
			borderStyle: "solid",
			borderColor: color("border"),
			backgroundColor: color("surface"),
		},
	});

/** In the editor the cards are stacked; src/scripts/connection-steps.ts pins them on the site. */
const connectionSteps = () => [
	flex("", [
		areaHeading("Apply for a new connection", "Mga hakbangin tungo sa pagpapakabit ng kuryente"),
		button("See the full requirements", LINKS.newConnection, "button is-tertiary"),
	], {
		htmlId: "service-connection",
		editorLabel: "Connection steps: heading",
		style: {
			flexDirection: "row",
			flexWrap: "wrap",
			justifyContent: "space-between",
			alignItems: "flex-end",
			gap: sp("06"),
			...areaTop,
			marginBottom: sp("07"),
		},
	}),
	box("steps_component", [
		grid("", { columns: 2, columnTracks: ["17rem", "1fr"], columnTracksTablet: ["1fr"] }, [
			el("container", "", { tag: "nav" }, CONNECTION_STEPS.map(stepLink), {
				editorLabel: "Progress indicator",
				attributes: [{ name: "aria-label", value: "Steps to a new connection" }],
				style: { display: "flex", flexDirection: "column", minWidth: px(0) },
				devices: { tablet: { flexDirection: "row" } },
			}),
			box("", CONNECTION_STEPS.map(stepCard), { editorLabel: "Step cards", style: { minWidth: px(0) } }),
		], { editorLabel: "Pinned area", style: { gap: sp("07") }, devices: { tablet: { gap: sp("05") } } }),
	], { editorLabel: "Connection steps" }),
];

/** The line and space above each area of Service information. */
const areaTop = { ...line("Top"), marginTop: sp("10"), paddingTop: sp("07") };

const areaHeading = (title, detail) =>
	flex("", [
		heading(3, title, "text-style-lead"),
		text(detail, "text-color-secondary"),
	], { style: { flexDirection: "column", gap: sp("03") } });

/** Heading in the first 4 columns, content in the other 12. */
const serviceArea = (slug, title, detail, content) =>
	grid("", { columns: 4, columnsTablet: 1 }, [
		areaHeading(title, detail),
		flex("column-span-3", content, {
			style: { flexDirection: "column", alignItems: "flex-start", gap: sp("06") },
		}),
	], {
		htmlId: `service-${slug}`,
		editorLabel: `Service: ${title}`,
		style: { gap: sp("07"), ...areaTop },
		devices: { tablet: { gap: sp("06") } },
	});

const officePanel = ({ office, name, address, note, contacts = [HOTLINE], map }) =>
	grid("", { columns: 3, columnsTablet: 1 }, [
		flex("", [
			flex("", [
				heading(4, name, "heading-style-03"),
				text(address, "text-color-secondary"),
			], { style: { flexDirection: "column", gap: sp("03") } }),
			...contacts.map(([label, { label: value, href }]) =>
				flex("", [
					text(label, "text-style-label text-color-secondary"),
					link(value, href, "text-style-link"),
				], { style: { flexDirection: "column", alignItems: "flex-start", gap: sp("02") } })),
			note && text(note, "text-style-label text-color-secondary"),
		], { style: { flexDirection: "column", gap: sp("05"), minWidth: px(0) } }),
		box("column-span-2", [
			el("map", "", { provider: "google", zoom: 16, embed: true, height: 360, linkText: "Open in Google Maps", ...map }),
		]),
	], {
		editorLabel: `Office: ${name}`,
		attributes: [{ name: "data-office", value: office }],
		style: { gap: sp("06"), ...pad("06", "05") },
	});

/** src/scripts/office-maps.ts shows each panel under its row of the table. */
export const officePanels = () =>
	box("", OFFICE_PANELS.map(officePanel), {
		editorLabel: "Office panels",
		attributes: [{ name: "data-office-panels", value: "" }],
		style: { width: { value: 100, unit: "%" } },
	});

export const OFFICES_INTRO = "Collection offices and sub-offices. Select an office for its map and contact details.";

export const services = () =>
	section("services", [
		heading(2, "Service information"),
		serviceArea("bill", "Know your bill", "What each line on your bill means", [
			text("The bill guide explains the charges on your statement. The power rates page shows the current price per kilowatt-hour."),
			flex("", [
				button("Read the bill guide", LINKS.knowYourBill),
				button("See power rates", LINKS.powerRates, "button is-tertiary"),
			], { style: { flexDirection: "row", flexWrap: "wrap", gap: px(16) } }),
		]),
		serviceArea("pay", "Pay at an office", OFFICES_INTRO, [
			el("data-table", "offices_table", {
				columns: ["Area", "Collection office", "Sub-offices"],
				rows: OFFICES,
			}),
			officePanels(),
		]),
		...connectionSteps(),
	], { extra: { htmlId: "services" } });

const rates = () =>
	section("rates", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("rates_content column-span-2", [
				heading(2, "Rate change for October 2026"),
				text("+₱0.2933", "rates_figure"),
				text("per kilowatt-hour, compared with the previous month"),
				button("See all power rates", LINKS.powerRates, "button is-secondary"),
			]),
			flex("rates_content column-span-2", [
				el("data-table", "rates_table", {
					columns: ["Charge", "PHP per kWh"],
					rows: [
						"Generation|−0.0438",
						"Transmission|+0.2300",
						"Distribution|0.0000",
						"Taxes (VAT)|+0.0200",
						"Others|+0.0871",
						"Total|+0.2933",
					],
				}),
				text("Others covers subsidies, the system loss charge, the universal charge and FIT-All.", "text-style-body-01"),
			]),
		]),
	], { extra: { htmlId: "rates" } });

/** One latest post per category: the list on the left and the rows on the right. */
const latestPost = (category, children, extra) =>
	el("loop", "", {
		collection: "posts",
		filter: `category=${category}`,
		limit: 1,
		display: "list",
		permalink: "/posts/{slug}",
	}, children, extra);

const latestLink = ({ slug, label, color: squareColor }) =>
	latestPost(slug, [
		listLink(`#news-${slug}`, label, squareColor,
			text("Post title", "text-style-label", { bind: { text: fromPost("title") } })),
	]);

const latestRow = ({ slug, label, readLabel, allLabel, gradient }, i) =>
	latestPost(slug, [
		grid("", { columns: 2, columnsTablet: 1 }, [
			rowText([
				flex("text-style-label text-color-secondary", [text(label), el("post-date", "", { format: "long" })], {
					style: { gap: sp("05") },
				}),
				el("post-title", "text-style-lead", { level: 3 }),
				el("post-excerpt", "text-color-secondary"),
				button(readLabel, "/posts", "button is-tertiary", {}, { bind: { href: fromPost("permalink") } }),
				link(allLabel, `/category/${slug}`, "text-style-link", {
					// Above the button's link, which site.css stretches over the row.
					style: { position: "relative", zIndex: 2, marginTop: "auto" },
				}),
			]),
			art({ decorative: true, width: 1000 }, panelExtra(label, gradient)),
		], { style: { position: "relative", gap: px(0) } }),
	], {
		htmlId: `news-${slug}`,
		editorLabel: `Latest: ${label}`,
		...(i > 0 ? { style: line("Top") } : {}),
	});

export const news = () =>
	section("news", [
		flex("section-header_component", [
			heading(2, "News & Events"),
			text("Announcements, public notices and stories from COTELCO."),
			link("All news", LINKS.news, "text-style-link"),
		]),
		stickyList("Latest news by category", NEWS_CATEGORIES.map(latestLink), NEWS_CATEGORIES.map(latestRow)),
	]);

const bids = (ctx) =>
	section("bids", [
		split("Bids", [link("All bids", LINKS.bids, "text-style-link-inverse")], [
			el("loop", "", {
				collection: "bids",
				limit: 6,
				partId: ctx.part("bid-row"),
				display: "list",
			}, [el("loop-empty", "", {}, [text("No open bids.")])]),
		]),
	]);

export const home = (ctx) => ({
	title: "Home",
	slug: "home",
	layout: layout("home", [hero(ctx), services(), rates(), news(), bids(ctx)]),
});
