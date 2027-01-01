/** What the service pages share: a header with a picture, and links to the other services. */
import { SERVICES } from "../content/services.mjs";
import { YELLOW_FADE, box, color, el, flex, grid, heading, pauseDots, px, rem, section, sp, text, tile } from "./nodes.mjs";

const full = { value: 100, unit: "%" };

const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });
export const rise = { entrance: { type: "fade-up", duration: 400, trigger: "view" } };
export const column = (gap, extra = {}) => ({ flexDirection: "column", alignItems: "flex-start", gap: sp(gap), ...extra });

/**
 * The words on the left, the service's picture on the right, in the moving print dots, glow and drift
 * of /board-of-directors (halftone.ts, site.css). The picture is a cut-out among power lines that fade
 * out at its sides: they give it depth, and no edge shows on the yellow.
 */
export const serviceHeader = (ctx, href, { name, statement, lead, actions = [], photo = SERVICES.find((service) => service.href === href)?.photo }) => {
	const words = section("header", [
		flex("", [
			heading(1, name, "text-style-label", { style: { motion: intro() } }),
			text(statement, "", {
				style: {
					fontSize: { var: "fluid-display-01", from: "fontSize" },
					fontWeight: 300,
					lineHeight: 1.15,
					motion: intro(120),
				},
			}),
			text(lead, "text-style-lead", { style: { motion: intro(240) } }),
			actions.length > 0 && flex("button-group", actions, { style: { marginTop: sp("05"), motion: intro(360) } }),
		], {
			style: column("06", { position: "relative", zIndex: 1, width: { value: 50, unit: "%" } }),
			devices: { mobile: { width: full } },
		}),
	], {
		padding: "padding-section-medium",
		extra: {
			style: { position: "relative", overflow: "hidden", minHeight: px(600), gradient: YELLOW_FADE },
			devices: { mobile: { minHeight: px(0) } },
		},
	});
	const picture = box("", [
		box("", [
			el("image", "", { ...ctx.image(photo, ""), decorative: true }, undefined, {
				style: { width: full, height: "auto" },
			}),
			pauseDots(),
		], {
			editorLabel: "Picture",
			attributes: [{ name: "data-halftone", value: "" }],
			style: { position: "absolute", right: px(0), bottom: px(0), width: { value: 46, unit: "%" }, maxWidth: px(720) },
			devices: { mobile: { position: "relative", width: full } },
		}),
	], {
		editorLabel: "Picture (drifts with the scroll)",
		attributes: [{ name: "data-hero-parallax", value: "service" }],
		style: { position: "absolute", top: px(0), left: px(0), right: px(0), bottom: px(0), zIndex: 0 },
		devices: { mobile: { position: "relative" } },
	});
	return { ...words, children: [...words.children, picture] };
};

/** The same words without a picture, for the pages that have none. */
export const plainHeader = ({ name, statement, lead, actions = [] }) =>
	section("header", [
		flex("", [
			heading(1, name, "text-style-label", { style: { motion: intro() } }),
			text(statement, "", {
				style: {
					fontSize: { var: "fluid-display-01", from: "fontSize" },
					fontWeight: 300,
					lineHeight: 1.15,
					maxWidth: rem(56),
					motion: intro(120),
				},
			}),
			text(lead, "text-style-lead", { style: { maxWidth: rem(44), motion: intro(240) } }),
			actions.length > 0 && flex("button-group", actions, { style: { marginTop: sp("05"), motion: intro(360) } }),
		], { style: column("06") }),
	], { padding: "padding-section-medium", extra: { style: { gradient: YELLOW_FADE } } });

/** Links to related pages, on the sand band that ends a page. */
export const related = (title, links) =>
	section("more", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [heading(2, title)], { style: { motion: rise } }),
			grid("tile_grid column-span-3", { columns: links.length, columnsTablet: 1 },
				links.map(([label, value, href]) => ({
					...tile(label, value, href),
					states: { hover: { backgroundColor: color("brand-yellow-light") } },
				})), { attributes: [{ name: "data-profile-motion", value: "" }], style: { motion: rise } }),
		]),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });

/** Heading and notes in the first four columns, content in the other twelve, with a line above. */
export const part = (title, notes, content, extra = {}) =>
	section("part", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [
				heading(2, title),
				...notes.map((note) => (typeof note === "string" ? text(note, "text-color-secondary", { style: { maxWidth: rem(36) } }) : note)),
			], { style: { motion: rise } }),
			box("column-span-3", content),
		]),
	], { padding: "padding-section-medium", extra });

/** Titles with a few lines each, side by side on the condensed grid. */
export const cells = (columns, items) =>
	grid("tile_grid", { columns, columnsTablet: 2, columnsMobile: 1 }, items.map(([title, ...lines]) =>
		flex("", [
			heading(3, title, "heading-style-03"),
			...lines.map((value) => (typeof value === "string" ? text(value, "text-style-body-01 text-color-secondary") : value)),
		], {
			style: column("04", {
				paddingTop: sp("06"), paddingBottom: sp("07"), paddingLeft: sp("06"), paddingRight: sp("06"),
				backgroundColor: color("surface"),
			}),
		})), { style: { borderWidth: px(1), borderStyle: "solid", borderColor: color("border") } });

/** The bill estimator (theme part `bill-estimator`) in a section of its own. */
export const estimate = (ctx, title, notes) =>
	part(title, notes, [
		el("part-ref", "", { partId: ctx.part("bill-estimator") }, [], {
			editorLabel: "Bill estimator",
			style: { borderWidth: px(1), borderStyle: "solid", borderColor: color("border") },
		}),
	], { htmlId: "estimate" });

export const bullets = (items) =>
	el("list", "text-style-body-01", { items }, undefined, { style: { color: color("text-secondary") } });

export const otherServices = (href) =>
	section("more", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [heading(2, "Other services")]),
			grid("tile_grid column-span-3", { columns: 2, columnsMobile: 1 },
				SERVICES.filter((service) => service.href !== href).map(({ label, title, href: to }) => ({
					...tile(label, title, to),
					states: { hover: { backgroundColor: color("brand-yellow-light") } },
				})), { attributes: [{ name: "data-profile-motion", value: "" }], style: { motion: rise } }),
		]),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });
