import { NEWS_CATEGORIES } from "../content/posts.mjs";
import { PER_KWH, RATES, bill, peso, signed } from "../content/rates.mjs";
import { SERVICES } from "../content/services.mjs";
import { LINKS } from "../links.mjs";
import { ARROW_DOWN, ARROW_RIGHT, CIRCLE_DASH, SQUARE } from "../lib/icons.mjs";
import {
	art, box, button, color, el, facts, flex, fromPost, grid, heading, icon, layout, line, link, px, rem, section, sp,
	split, stat, text,
} from "../lib/nodes.mjs";

/**
 * Photo and its number of layers (design/media/step-photo-<photo>-<n>.webp) | short name for the
 * progress list | Filipino | English | facts from COTELCO's new connection page (January 2020).
 */
const CONNECTION_STEPS = [
	["seminar", 3, "Attend the seminar", "Pagdalo sa Pre-membership Education Seminar o PMES", "PMES attendance", [
		["When", "Wednesdays and Fridays, 9:00 to 11:00 am"],
		["Where", "Manubuan, Matalam"],
		["Bring", "A pen"],
	]],
	["electrician", 2, "Hire an electrician", "Pagkuha ng elektrisyan", "Hiring of electrician", [
		["Choose", "An accredited electrician"],
		["Paper", "Electrician Association Clearance"],
	]],
	["estimate", 2, "Estimate the wiring", "Pagtantiya sa mga materyales para sa “house wiring”", "House wiring estimate by an accredited electrician", [
		["Over 80 m", "From our pole to your house, the meter needs its own steel pole"],
		["Farthest", "1,000 m from our pole"],
	]],
	["materials", 2, "Buy the materials", "Pagbili sa mga materyales", "Material purchase", [
		["Wire", "Size #8, color coded: the live wire is black"],
		["Support", "An angle bar or flat bar"],
	]],
	["installation", 2, "Install the wiring", "Paglagay ng mga nabiling materyales", "Installation", [
		["Entrance", "10 ft above the ground"],
		["Meter", "6 ft above the ground"],
	]],
	["documents", 2, "Submit first papers", "Paunang pagpasa ng mga dokumentong kakailanganin sa pagsisiyasat ng COTELCO inspectors", "Submission of initial requirements for inspection", [
		["Papers", "Nine in all, with your permits and your barangay or BAPA clearance"],
	]],
	["inspection", 3, "Have it inspected", "Pagsisiyasat ng mga COTELCO inspectors", "Inspection by COTELCO inspectors", [
		["When", "Every day in 11 of our 12 towns"],
		["Banisilan", "Not on the schedule: call our hotline to ask"],
	]],
	["final", 2, "Submit final papers", "Pinal na pagpasa ng mga dokumentong kakailanganin sakaling makapasa sa pagsisiyasat", "Final submission of documentary requirements", [
		["From us", "Final Inspection Report and Area Clearance"],
	]],
	["payment", 2, "Pay the fees", "Pagbayad", "Payment", [
		["Home", "₱617.00, of which ₱500.00 is a bill deposit"],
		["Business", "₱1,653.00, also for public buildings"],
	]],
	["meter", 3, "Get wire and meter", "Pagkuha ng service drop wire at kWh meter", "Withdrawal of service drop wire and kWh meter", [
		["Meter", "Free for homes. Others paid ₱1,200.00 for it with the fees"],
	]],
	["connected", 2, "Get connected", "Pagpapailaw", "Connection and energization", [
		["COTELCO", "Connects your line and switches it on"],
	]],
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
								button("See our services", LINKS.services, "button", { iconSvg: ARROW_DOWN }),
								button("About COTELCO", LINKS.companyProfile, "button is-tertiary"),
							]),
						]),
						flex("hero_footer", [
							// Shown and wired up by src/scripts/hero-video.ts; without JavaScript it does nothing.
							button("Pause video", undefined, "hero_video-toggle", {}, {
								htmlId: "hero-video-toggle",
								attributes: [{ name: "data-video-toggle", value: "" }],
								// Turned off in EmVB: clear Advanced > Hide on to bring it back.
								hiddenOn: ["desktop", "laptop", "tablet", "mobile"],
							}),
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

/** A photo card. The whole card is the link. */
const serviceCard = (ctx) => ({ title, detail, photo, href }) =>
	el("flexbox", "news_card", { href }, [
		box("news_card-media", [
			el("image", "news_card-image", { ...ctx.image(photo, ""), decorative: true }),
		], { style: { aspectRatio: "4/5" } }),
		flex("news_card-content", [
			flex("", [heading(3, title, "news_card-title"), icon(ARROW_RIGHT, "", { style: { flexShrink: 0, marginTop: px(6) } })], {
				style: { flexDirection: "row", flexWrap: "nowrap", justifyContent: "space-between", alignItems: "flex-start", gap: sp("03") },
			}),
			// The title says enough where the cards are narrow.
			text(detail, "text-style-body-01 text-color-secondary", { hiddenOn: ["mobile"] }),
		], { devices: { mobile: { paddingTop: sp("04"), paddingBottom: sp("04"), paddingLeft: sp("04"), paddingRight: sp("04") } } }),
	], {
		editorLabel: `Service: ${title}`,
		style: { color: color("text-primary"), textDecoration: "none" },
		states: { hover: { backgroundColor: color("brand-yellow-light") } },
	});

const services = (ctx) =>
	section("services", [
		flex("section-header_component", [
			heading(2, "How can we help today?"),
			text("Pick a service to see how it works."),
		]),
		grid("news_list", { columns: 4, columnsTablet: 4, columnsMobile: 2 }, SERVICES.filter(({ card }) => card).map(serviceCard(ctx)), {
			editorLabel: "Services",
			// The company profile's hover: site.css moves the photo closer.
			attributes: [{ name: "data-profile-motion", value: "" }],
			style: { marginTop: sp("07") },
			devices: { tablet: { gap: sp("05") }, mobile: { gap: sp("03") } },
		}),
	], { extra: { htmlId: "services" } });

const pad = (y, x) => ({ paddingTop: sp(y), paddingBottom: sp(y), paddingLeft: sp(x), paddingRight: sp(x) });

/** Carbon's vertical progress indicator; a row of icons on tablets and phones. */
const stepLink = ([, , name], i) =>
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

/** Each step's photo, cut into layers, back to front (design/tools/step-photos). */
const stepLayers = (photo, layers) =>
	Array.from({ length: layers }, (_, i) => `step-photo-${photo}-${i + 1}.webp`);
export const STEP_PHOTOS = CONNECTION_STEPS.flatMap(([photo, layers]) => stepLayers(photo, layers));

const stepCard = (ctx) => ([photo, layers, name, filipino, english, details], i) =>
	grid("", { columns: 2, columnTracks: ["2fr", "3fr"], columnTracksTablet: ["1fr", "1fr"], columnTracksMobile: ["1fr"] }, [
		flex("", [
			flex("", [
				text(`Step ${i + 1} of ${CONNECTION_STEPS.length}`, "text-style-label text-color-secondary"),
				heading(3, filipino, "text-style-lead", { devices: { mobile: { fontSize: px(18) } } }),
				text(english, "text-color-secondary", { devices: { mobile: { fontSize: px(14) } } }),
			], { style: { flexDirection: "column", gap: sp("05") }, devices: { mobile: { gap: sp("03") } } }),
			facts(details),
		], {
			style: {
				flexDirection: "column",
				justifyContent: "space-between",
				gap: sp("06"),
				minWidth: px(0),
				...pad("07", "07"),
			},
			devices: { tablet: pad("06", "06"), mobile: { gap: sp("04"), ...pad("05", "05"), paddingBottom: sp("02") } },
		}),
		// To change the photo: replace the Images in this box, the background first. site.css stacks
		// them and moves each at its own pace as the step scrolls.
		box("", stepLayers(photo, layers).map((file) =>
			el("image", "", { ...ctx.image(file, ""), decorative: true }, undefined, {
				style: { width: { value: 100, unit: "%" }, height: { value: 100, unit: "%" }, objectFit: "cover" },
			})), {
			editorLabel: `Photo: ${name}`,
			attributes: [{ name: "data-step-layers", value: "" }],
			style: { minWidth: px(0), minHeight: px(0), overflow: "hidden", backgroundColor: color("surface-muted") },
			devices: { mobile: { order: -1 } },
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
const connection = (ctx) =>
	section("connection", [
		flex("", [
			flex("section-header_component", [
				heading(2, "Apply for a new connection"),
				text("Mga hakbangin tungo sa pagpapakabit ng kuryente", "text-color-secondary"),
			]),
			button("Papers, fees and standards", LINKS.newConnection, "button is-tertiary"),
		], {
			editorLabel: "Connection steps: heading",
			style: {
				flexDirection: "row",
				flexWrap: "wrap",
				justifyContent: "space-between",
				alignItems: "flex-end",
				gap: sp("06"),
				marginBottom: sp("07"),
			},
		}),
		box("steps_component", [
			grid("", { columns: 2, columnTracks: ["17rem", "1fr"], columnTracksTablet: ["1fr"] }, [
				el("container", "", { tag: "nav" }, CONNECTION_STEPS.map(stepLink), {
					editorLabel: "Progress indicator",
					attributes: [{ name: "aria-label", value: "Steps to a new connection" }],
					style: { flexDirection: "column", minWidth: px(0) },
					devices: { tablet: { flexDirection: "row" } },
				}),
				box("", CONNECTION_STEPS.map(stepCard(ctx)), { editorLabel: "Step cards", style: { minWidth: px(0) } }),
			], { editorLabel: "Pinned area", style: { gap: sp("07") }, devices: { tablet: { gap: sp("05") } } }),
		], { editorLabel: "Connection steps" }),
	], { extra: { htmlId: "new-connection", style: { backgroundColor: color("surface-muted") } } });

/**
 * src/scripts/bill-estimate.ts adds a slider and a number box, and works the figures out from the
 * attributes. Without it, the box shows a 200 kWh month.
 */
const HOME_KWH = 200;
const hook = (name, value = "") => ({ name, value: String(value) });
const estimator = () =>
	flex("rates_content column-span-2", [
		flex("", [
			text("Estimate your bill for a month", "text-style-label text-color-secondary"),
			text(`${HOME_KWH} kWh`, "text-style-label", { attributes: [hook("data-estimate-use")] }),
		], { style: { flexDirection: "row", justifyContent: "space-between", gap: sp("05"), width: { value: 100, unit: "%" } } }),
		text(`≈ ${peso(bill(HOME_KWH), 0)}`, "rates_figure", { attributes: [hook("data-estimate-total")] }),
		// Our own sum from COTELCO's rates, not a COTELCO figure.
		flex("", [
			text(`${signed(RATES.change * HOME_KWH, 0)} from ${RATES.previous}.`, "text-color-secondary", { attributes: [hook("data-estimate-change")] }),
			text("An estimate for homes, with VAT. Discounts and other charges are not in it.", "text-color-secondary"),
		], { style: { flexDirection: "row", flexWrap: "wrap", gap: sp("02") } }),
	], {
		editorLabel: "Bill estimator (rates are in its attributes)",
		attributes: [
			hook("data-bill-estimate", HOME_KWH),
			hook("data-rate", PER_KWH.toFixed(4)),
			hook("data-monthly", RATES.monthly),
			hook("data-change", RATES.change),
			hook("data-previous", RATES.previous),
		],
		style: { ...pad("07", "06"), backgroundColor: color("surface") },
		// The class goes back to one column on tablets, but this box still needs both.
		devices: { tablet: { gridColumnSpan: 2 }, mobile: { gridColumnSpan: 1 } },
	});

const [[, generation], [, transmission]] = RATES.changes;
const rates = () =>
	section("rates", [
		flex("section-header_component", [
			heading(2, "At a glance"),
			text(`What homes pay for electricity in ${RATES.month}.`),
			button("See every charge", LINKS.powerRates, "button is-secondary"),
		]),
		grid("tile_grid", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
			stat("Rate for homes", peso(RATES.total), "per kilowatt-hour, from COTELCO’s rate schedule."),
			stat(`Change from ${RATES.previous}`, signed(RATES.change),
				`per kilowatt-hour. Generation: ${signed(generation)}. Transmission: ${signed(transmission)}.`),
			estimator(),
		], { style: { marginTop: sp("07") } }),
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
	layout: layout("home", [hero(ctx), services(ctx), connection(ctx), rates(), news(), bids(ctx)]),
});
