/**
 * COTELCO design system, published to EmVB's Site styles.
 *
 * Structure follows IBM's Carbon Design System: type, spacing, grid, motion and component values
 * are copied from @carbon/type 11.72, @carbon/layout 11.64 and @carbon/styles 1.121. Variable names
 * are Carbon's token names; class names are Client-First.
 *
 * Colours are COTELCO's, not Carbon's: the yellow (#FEBE00), black and grey of cotelco.com.ph, plus
 * the night blue of its Bids band. Yellow text on white fails contrast (1.7:1), so yellow is only
 * ever a surface with ink text on it; `brand-yellow-dark` is the version that is safe as text.
 */
import { classId } from "./lib/nodes.mjs";

const DESIGN_SCHEMA_VERSION = 17;

// ---------- Variables ----------

const color = (id, name, value) => ({ id, name, value });
const rem = (value) => ({ value, unit: "rem" });
/** A fixed size, or a fluid one growing from `min` to `max` px between Carbon's sm and max widths. */
const size = (id, name, min, max = min) => ({
	id,
	name,
	value: rem(max / 16),
	...(min === max ? {} : { fluid: { min, max } }),
});

const colors = [
	color("background", "Background", "#FBF9F4"),
	color("surface", "Surface / White", "#FFFFFF"),
	color("surface-muted", "Surface / Sand", "#F2EEE4"),
	color("surface-inverse", "Surface / Ink", "#15130E"),
	color("surface-night", "Surface / Night blue", "#14242D"),
	color("border", "Border", "#E0DACB"),
	color("border-inverse", "Border / On dark", "#34444D"),
	color("text-primary", "Text / Primary", "#15130E"),
	color("text-secondary", "Text / Secondary", "#5C574C"),
	color("text-inverse", "Text / On dark", "#FFFFFF"),
	color("text-inverse-muted", "Text / On dark, muted", "#B9C4C9"),
	color("brand-yellow", "Brand / Yellow", "#FEBE00"),
	color("brand-yellow-hover", "Brand / Yellow hover", "#EDAF00"),
	color("brand-yellow-light", "Brand / Yellow light", "#FFF0C2"),
	color("brand-yellow-dark", "Brand / Yellow dark", "#7A5900"),
	color("scrim-soft", "Scrim / Soft", "#FBF9F4B3"),
	color("scrim-clear", "Scrim / Clear", "#FBF9F400"),
];

/** Carbon type tokens. Fluid ones run between the token's smallest and largest breakpoint size. */
const fontSizes = [
	size("label-01", "Label 01", 12),
	size("body-01", "Body 01", 14),
	size("body-02", "Body 02", 16),
	size("heading-03", "Heading 03", 20),
	size("fluid-heading-03", "Fluid heading 03", 20, 24),
	size("fluid-heading-04", "Fluid heading 04", 28, 32),
	size("fluid-paragraph-01", "Fluid paragraph 01", 24, 32),
	size("fluid-heading-05", "Fluid heading 05", 32, 60),
	size("fluid-display-01", "Fluid display 01", 42, 76),
];

/** Carbon spacing tokens. */
const spacings = [
	["01", 2], ["02", 4], ["03", 8], ["04", 12], ["05", 16], ["06", 24], ["07", 32],
	["08", 40], ["09", 48], ["10", 64], ["11", 80], ["12", 96], ["13", 160],
].map(([step, value]) => size(`spacing-${step}`, `Spacing ${step}`, value));

// ---------- References ----------

const c = (id) => ({ var: id });
const sp = (step) => ({ var: `spacing-${step}`, from: "spacing" });
const fs = (id) => ({ var: id, from: "fontSize" });
const ff = (id) => ({ var: id, from: "font" });
const px = (value) => ({ value, unit: "px" });
const pct = (value) => ({ value, unit: "%" });
const ch = (value) => ({ value, unit: "ch" });

const padY = (step) => ({ paddingTop: sp(step), paddingBottom: sp(step) });
const padX = (step) => ({ paddingLeft: sp(step), paddingRight: sp(step) });
const pad = (step) => ({ ...padY(step), ...padX(step) });
const row = (gap, extra = {}) => ({ flexDirection: "row", alignItems: "center", gap: sp(gap), ...extra });
const stack = (gap, extra = {}) => ({ flexDirection: "column", gap: sp(gap), ...extra });
/** `border-style` applies to every side, so the others need an explicit zero. */
const line = (side, value = "border") => ({
	borderTopWidth: px(0),
	borderRightWidth: px(0),
	borderBottomWidth: px(0),
	borderLeftWidth: px(0),
	[`border${side}Width`]: px(1),
	borderStyle: "solid",
	borderColor: c(value),
});
/** duration-fast-01 and standard easing, productive. */
const ease = { motion: { transition: { duration: 70, easing: "ease-out", property: "colors" } } };

/** A Carbon type token as style properties. */
const type = (id, weight, lineHeight, tracking = 0) => ({
	fontSize: fs(id),
	fontWeight: weight,
	lineHeight,
	letterSpacing: px(tracking),
});
const TYPE = {
	label01: type("label-01", 400, 1.33333, 0.32),
	body01: type("body-01", 400, 1.42857, 0.16),
	bodyCompact01: type("body-01", 400, 1.28572, 0.16),
	headingCompact01: type("body-01", 600, 1.28572, 0.16),
	body02: type("body-02", 400, 1.5),
	heading02: type("body-02", 600, 1.5),
	heading03: type("heading-03", 400, 1.4),
	fluidHeading03: type("fluid-heading-03", 400, 1.35),
	fluidHeading04: type("fluid-heading-04", 400, 1.25),
	fluidHeading05: type("fluid-heading-05", 300, 1.18),
	fluidParagraph01: type("fluid-paragraph-01", 300, 1.3),
	fluidDisplay01: type("fluid-display-01", 300, 1.15),
};

/** One class: a Client-First name, its style, and optional states / devices / hiddenOn. */
const cls = (name, style, rest = {}) => ({ id: classId(name), name, style, ...rest });

// ---------- Utility classes ----------

const utilities = [
	// Grid margin plus half a gutter: 16 on phones, 32 above.
	cls("padding-global", padX("07"), { devices: { mobile: padX("05") } }),
	cls("container-large", { width: pct(100), maxWidth: rem(95), marginLeft: "auto", marginRight: "auto" }),
	cls("padding-section-medium", padY("10"), { devices: { mobile: padY("09") } }),
	cls("padding-section-large", padY("12"), { devices: { tablet: padY("10") } }),
	cls("layout_grid", { gap: sp("07"), alignItems: "flex-start" }),
	cls("column-span-2", { gridColumnSpan: 2, minWidth: px(0) }, { devices: { tablet: { gridColumnSpan: 1 } } }),
	cls("column-span-3", { gridColumnSpan: 3, minWidth: px(0) }, { devices: { tablet: { gridColumnSpan: 1 } } }),
	cls("heading-style-03", TYPE.heading03),
	cls("text-style-label", TYPE.label01),
	cls("text-style-body-01", TYPE.body01),
	cls("text-style-lead", { ...TYPE.fluidHeading03, maxWidth: ch(48) }),
	cls("text-color-secondary", { color: c("text-secondary") }),
	cls("text-color-inverse-muted", { color: c("text-inverse-muted") }),
	cls("text-style-link", {
		...TYPE.bodyCompact01,
		color: c("brand-yellow-dark"),
		textDecoration: "none",
	}, { states: { hover: { color: c("text-primary"), textDecoration: "underline" } } }),
	cls("text-style-link-inverse", {
		...TYPE.bodyCompact01,
		color: c("brand-yellow"),
		textDecoration: "none",
	}, { states: { hover: { textDecoration: "underline" } } }),
	cls("text-rich-text", TYPE.body02),
	// Carbon button, size lg: 48 high with the label at the start and the icon at the end.
	cls("button", {
		...TYPE.bodyCompact01,
		...padX("05"),
		paddingTop: px(14),
		paddingBottom: px(14),
		gap: sp("07"),
		justifyContent: "space-between",
		backgroundColor: c("brand-yellow"),
		color: c("text-primary"),
		borderWidth: px(1),
		borderStyle: "solid",
		borderColor: c("brand-yellow"),
		borderRadius: px(0),
		textDecoration: "none",
		textAlign: "left",
		cursor: "pointer",
		...ease,
	}, { states: { hover: { backgroundColor: c("brand-yellow-hover"), borderColor: c("brand-yellow-hover") } } }),
	cls("is-secondary", {
		backgroundColor: c("surface-inverse"),
		borderColor: c("surface-inverse"),
		color: c("text-inverse"),
	}, { states: { hover: { backgroundColor: c("text-secondary"), borderColor: c("text-secondary") } } }),
	cls("is-tertiary", {
		backgroundColor: c("background"),
		borderColor: c("surface-inverse"),
		color: c("text-primary"),
	}, {
		states: {
			hover: { backgroundColor: c("surface-inverse"), borderColor: c("surface-inverse"), color: c("text-inverse") },
		},
	}),
	cls("button-group", row("05", { flexWrap: "wrap" })),
];

// ---------- Components ----------

/** Carbon structured list row, as a link. `gap` is the grid gutter. */
const listRow = (border, hover) => [
	{ ...line("Top", border), ...padY("05"), gap: sp("07"), alignItems: "flex-start", textDecoration: "none", ...ease },
	{ states: { hover }, devices: { mobile: { gap: sp("03") } } },
];

const components = [
	// Title block of a section.
	cls("section-header_component", stack("05", { alignItems: "flex-start" })),

	// Navigation: Carbon UI shell header, 48 high.
	cls("nav_component", { backgroundColor: c("background"), ...line("Bottom") }),
	cls("nav_layout", row("05", { minHeight: px(80), gap: px(0) })),
	cls("nav_brand", { ...padX("07"), flexShrink: 0 }, { devices: { mobile: padX("05") } }),
	cls("nav_logo", { width: px(200), height: "auto" }),
	cls("nav_menu", { ...TYPE.bodyCompact01, gap: px(0) }, { hiddenOn: ["tablet", "mobile"] }),
	cls("nav_hotline", {
		...TYPE.bodyCompact01,
		...padX("05"),
		...row("03"),
		marginLeft: "auto",
		height: px(48),
		backgroundColor: c("brand-yellow"),
		color: c("text-primary"),
		textDecoration: "none",
		whiteSpace: "nowrap",
		...ease,
	}, { states: { hover: { backgroundColor: c("brand-yellow-hover") } } }),
	cls("nav_hotline-label", {}, { hiddenOn: ["mobile"] }),
	cls("nav_hotline-number", { fontWeight: 600 }),
	cls("nav_menu-button", {
		width: px(48),
		height: px(48),
		paddingTop: px(0),
		paddingBottom: px(0),
		paddingLeft: px(0),
		paddingRight: px(0),
		flexShrink: 0,
		backgroundColor: c("background"),
		color: c("text-primary"),
		borderWidth: px(0),
		borderRadius: px(0),
	}, { hiddenOn: ["desktop", "laptop"], states: { hover: { backgroundColor: c("surface-muted") } } }),
	cls("nav_panel", stack("07")),
	cls("nav_panel-menu", { ...TYPE.headingCompact01, ...stack("01"), gap: px(0) }),

	// Menu panels: links beside a flat-colour featured card. Placed by site.css.
	cls("mega-menu_component", { ...padX("07"), ...padY("07") }, { devices: { tablet: { ...padX("01"), ...padY("05") } } }),
	cls("mega-menu_layout", { gap: sp("07"), alignItems: "stretch" }, { devices: { tablet: { gap: sp("06") } } }),
	cls("mega-menu_item-title", TYPE.heading02),
	cls("mega-menu_row", {
		...row("05", { flexWrap: "nowrap" }), ...line("Bottom"), ...padY("06"), ...padX("05"), color: c("text-primary"), textDecoration: "none", ...ease,
	}, {
		states: { hover: { backgroundColor: c("surface-muted") } },
		devices: { tablet: { ...padY("04"), ...padX("03") } },
	}),
	cls("mega-menu_row-content", { ...row("05"), flexGrow: 1 }, {
		devices: { tablet: { flexDirection: "column", alignItems: "flex-start", gap: px(0) } },
	}),
	cls("mega-menu_group", stack("03"), { devices: { tablet: { marginBottom: sp("05") } } }),
	cls("mega-menu_label", { ...TYPE.label01, fontWeight: 600, ...padX("05") }, { devices: { tablet: padX("03") } }),
	cls("mega-menu_items", { gap: sp("05") }, { devices: { tablet: { gap: px(0) } } }),
	cls("mega-menu_item", {
		...row("05", { alignItems: "flex-start", flexWrap: "nowrap" }), ...pad("05"), color: c("text-primary"), textDecoration: "none", ...ease,
	}, {
		states: { hover: { backgroundColor: c("surface-muted") } },
		devices: { tablet: { ...padY("04"), ...padX("03") } },
	}),
	cls("mega-menu_item-content", stack("01", { alignItems: "flex-start" })),
	cls("mega-menu_feature", { ...stack("05"), ...pad("06"), textDecoration: "none" }, { devices: { tablet: pad("05") } }),
	cls("mega-menu_frames", { gap: sp("03"), marginTop: "auto" }),
	cls("mega-menu_frame", { width: pct(100), height: "auto", aspectRatio: "4/3", objectFit: "cover" }),
	cls("mega-menu_download", {
		...row("05", { justifyContent: "space-between", flexWrap: "nowrap" }), ...pad("05"),
		backgroundColor: c("surface"), color: c("text-primary"), textDecoration: "none", ...ease,
	}, { states: { hover: { backgroundColor: c("surface-muted") } } }),

	// Hero: expressive lead space with link tiles along its lower edge.
	cls("section_hero", {
		position: "relative",
		backgroundSize: "cover",
		backgroundPosition: "center",
		overlay: {
			gradient: {
				type: "linear",
				angle: 90,
				stops: [
					{ color: c("background"), at: 0 },
					{ color: c("background"), at: 28 },
					{ color: c("scrim-soft"), at: 50 },
					{ color: c("scrim-clear"), at: 76 },
				],
			},
		},
	}, {
		devices: {
			tablet: {
				overlay: {
					gradient: {
						type: "linear",
						angle: 180,
						stops: [
							{ color: c("background"), at: 0 },
							{ color: c("background"), at: 46 },
							{ color: c("scrim-clear"), at: 76 },
						],
					},
				},
			},
		},
	}),
	cls("hero_component", stack("10", {
		justifyContent: "space-between",
		minHeight: { value: 76, unit: "vh" },
		paddingTop: sp("12"),
		paddingBottom: sp("07"),
	}), { devices: { tablet: { paddingTop: sp("09") }, mobile: { paddingBottom: sp("05") } } }),
	cls("hero_content", stack("06", { alignItems: "flex-start", maxWidth: rem(42) })),
	cls("hero_heading", { ...TYPE.fluidDisplay01, maxWidth: ch(13) }),
	cls("hero_footer", stack("05", { alignItems: "stretch" })),
	cls("hero_video-toggle", {
		...TYPE.bodyCompact01,
		...padX("05"),
		paddingTop: px(6),
		paddingBottom: px(6),
		alignSelf: "flex-end",
		backgroundColor: c("surface-inverse"),
		color: c("text-inverse"),
		borderWidth: px(1),
		borderStyle: "solid",
		borderColor: c("surface-inverse"),
		borderRadius: px(0),
		cursor: "pointer",
	}, { states: { hover: { backgroundColor: c("text-secondary") } } }),

	// Carbon clickable tile. `tile_grid` is the condensed grid: one-pixel gutters.
	cls("tile_grid", { gap: px(1), backgroundColor: c("border") }),
	cls("tile_link", {
		...stack("03", { alignItems: "stretch" }),
		...pad("05"),
		minHeight: px(96),
		backgroundColor: c("surface"),
		color: c("text-primary"),
		textDecoration: "none",
		...ease,
	}, {
		states: { hover: { backgroundColor: c("surface-muted") } },
		devices: { mobile: { minHeight: px(0) } },
	}),
	cls("tile_value", row("05", { justifyContent: "space-between", alignItems: "flex-end", marginTop: "auto" })),

	// Services
	// Hook for the pinned steps: see public/styles/site.css and src/scripts/connection-steps.ts.
	cls("steps_component", {}),

	cls("offices_table", { width: pct(100) }),

	// Rates
	cls("section_rates", { backgroundColor: c("brand-yellow") }),
	cls("rates_content", stack("06", { alignItems: "flex-start" })),
	cls("rates_figure", { ...TYPE.fluidDisplay01, lineHeight: 1 }),
	cls("rates_table", { width: pct(100) }),

	// News cards (homepage, archive and related posts): Carbon tile with a 16:9 image.
	cls("news_list", { gap: sp("07") }, { devices: { mobile: { gap: sp("05") } } }),
	// The lead story of /posts: see site.css.
	cls("is-lead", {}),
	// Hooks for what EmVB has no setting for: see public/styles/site.css.
	cls("news-latest_component", {}),
	cls("news-latest_art", {}),
	cls("news_card", {
		...stack("01", { gap: px(0) }),
		height: pct(100),
		backgroundColor: c("surface"),
		...ease,
	}, { states: { hover: { backgroundColor: c("surface-muted") } } }),
	cls("news_card-media", { backgroundColor: c("surface-muted"), overflow: "hidden", aspectRatio: "16/9" }),
	cls("news_card-image", { width: pct(100), height: pct(100), objectFit: "cover" }),
	cls("news_card-content", stack("03", { ...pad("05"), flexGrow: 1 })),
	cls("news_card-title", TYPE.heading03),
	cls("news_card-excerpt", { ...TYPE.body02, color: c("text-secondary") }),
	cls("news_card-meta", row("04", { marginTop: "auto", paddingTop: sp("05") })),

	// Management staff and directors: portrait panel, name and title. A card with a link is an <a>.
	cls("staff_card", {
		...stack("05", { alignItems: "flex-start" }),
		...pad("05"),
		paddingBottom: sp("06"),
		backgroundColor: c("surface"),
		borderWidth: px(1),
		borderStyle: "solid",
		borderColor: c("border"),
		color: c("text-primary"),
		textDecoration: "none",
		cursor: "pointer",
		...ease,
	}, { states: { hover: { borderColor: c("text-primary") } } }),
	cls("staff_card-media", { width: pct(100), aspectRatio: "1/1", overflow: "hidden" }),
	cls("staff_card-image", { width: pct(100), height: pct(100), objectFit: "cover", objectPosition: "bottom" }),
	cls("staff_card-content", stack("02", { alignItems: "flex-start" })),
	// Board of directors: a district and its director. town-map.ts lights it up with the map.
	cls("district_item", row("05", { ...line("Top"), ...pad("05"), justifyContent: "space-between" })),

	// Page header: breadcrumb, title, description, category pills and search box.
	cls("page-header_component", { backgroundColor: c("surface-muted") }),
	cls("page-header_content", stack("05", { alignItems: "flex-start", paddingTop: sp("06"), paddingBottom: sp("09") })),
	cls("page-header_title", { ...TYPE.fluidHeading05, paddingTop: sp("07") }),
	cls("news_filter", { ...TYPE.bodyCompact01, gap: sp("03") }),
	cls("news_pagination", { ...TYPE.bodyCompact01, paddingTop: sp("07") }),

	// Power advisories and bids: Carbon structured lists.
	cls("advisory_list", { gap: px(0) }),
	cls("advisory_item", { ...listRow("border")[0], color: c("text-primary") },
		listRow("border", { backgroundColor: c("surface-muted") })[1]),
	cls("advisory_content", stack("03")),
	cls("section_bids", { backgroundColor: c("surface-night"), color: c("text-inverse") }),
	cls("bids_item", { ...listRow("border-inverse")[0], color: c("text-inverse") },
		listRow("border-inverse", { color: c("brand-yellow") })[1]),

	// Article
	cls("breadcrumb_component", { ...row("03"), ...TYPE.bodyCompact01 }),
	// Carbon heading-06, and heading-05 on phones.
	cls("article_title", { fontSize: rem(2.625), fontWeight: 300, lineHeight: 1.199, letterSpacing: px(0), paddingTop: sp("07") }, {
		devices: { mobile: { fontSize: rem(2), lineHeight: 1.25 } },
	}),

	// Footer
	cls("footer_component", { backgroundColor: c("surface-inverse"), color: c("text-inverse") }),
	cls("footer_layout", { gap: sp("07") }),
	cls("footer_column", stack("05", { alignItems: "flex-start" })),
	cls("footer_title", TYPE.headingCompact01),
	cls("footer_link", { ...TYPE.bodyCompact01, color: c("text-inverse-muted"), textDecoration: "none" }, {
		states: { hover: { color: c("text-inverse"), textDecoration: "underline" } },
	}),
	cls("footer_bottom", { ...row("05"), ...line("Top", "border-inverse"), ...padY("05") }),
];

// ---------- Tag defaults ----------

const tag = (style) => ({ fontFamily: ff("body"), ...style });

const defaults = {
	h1: tag(TYPE.fluidHeading05),
	h2: tag(TYPE.fluidHeading04),
	h3: tag(TYPE.heading03),
	h4: tag(TYPE.heading02),
	h5: tag(TYPE.heading02),
	h6: tag(TYPE.heading02),
	button: { fontFamily: ff("body") },
};

/** `fonts` comes from the Google Fonts import in push.mjs, so every file is served by the site. */
export function siteStyles(fonts) {
	const classes = [...utilities, ...components];
	const ids = new Set(classes.map((item) => item.id));
	if (ids.size !== classes.length) throw new Error("Two classes share an id");
	return {
		schemaVersion: DESIGN_SCHEMA_VERSION,
		variables: { colors, fonts, fontSizes, spacings },
		classes,
		fluidRange: { minWidth: 320, maxWidth: 1584 },
		defaults,
	};
}

/** Weights to self-host for each font variable: the four Carbon uses. */
export const FONTS = [
	{
		id: "body",
		name: "IBM Plex Sans",
		family: "IBM Plex Sans",
		fallback: "'Helvetica Neue', Arial, sans-serif",
		faces: [[300, "normal"], [400, "normal"], [400, "italic"], [600, "normal"]],
	},
];
