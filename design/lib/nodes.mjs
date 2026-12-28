/** Small builders for EmVB layout documents, so pages read as structure rather than JSON. */
import { ARROW_RIGHT, PAUSE } from "./icons.mjs";

export const LAYOUT_SCHEMA_VERSION = 18;

/** Client-First name (`hero_component`) to the id EmVB allows (`hero-component`). */
export const classId = (name) => name.replaceAll("_", "-");

/**
 * One element. `classes` is a space-separated list of Client-First names.
 * `extra` holds shared node fields: htmlId, attributes, bind, style, hiddenOn, editorLabel.
 */
export function el(type, classes = "", props = {}, children, extra = {}) {
	const ids = classes.split(" ").filter(Boolean).map(classId);
	return {
		type,
		props,
		...(ids.length > 0 ? { classes: ids } : {}),
		...(children ? { children: children.filter(Boolean) } : {}),
		...extra,
	};
}

/** A plain div: no gap or alignment. For those, use `flex` (a class sets its direction). */
export const box = (classes, children, extra) => el("div-block", classes, {}, children, extra);
export const flex = (classes, children, extra) => el("flexbox", classes, {}, children, extra);
export const grid = (classes, props, children, extra) => el("grid", classes, props, children, extra);
export const heading = (level, text, classes, extra) =>
	el("heading", classes, { level, text }, undefined, extra);
export const text = (value, classes, extra) => el("text", classes, { text: value }, undefined, extra);
export const link = (value, href, classes, extra) =>
	el("link", classes, { text: value, href }, undefined, extra);
/** Links get Carbon's trailing arrow; plain buttons carry no icon. */
export const button = (value, href, classes = "button", props = {}, extra) =>
	el("button", classes, {
		text: value,
		href,
		...(href ? { iconSvg: ARROW_RIGHT, iconPosition: "after" } : {}),
		...props,
	}, undefined, extra);
/** A decorative icon. */
export const icon = (markup, classes, extra) =>
	el("svg", classes, { markup, decorative: true, size: 16 }, undefined, extra);

// Values for an element's own `style`.
/** A Carbon spacing variable. */
export const sp = (step) => ({ var: `spacing-${step}`, from: "spacing" });
export const color = (id) => ({ var: id });
export const px = (value) => ({ value, unit: "px" });
export const rem = (value) => ({ value, unit: "rem" });
/** A 1px line on one side: `border-style` covers every side, so the others need a zero. */
export const line = (side) => ({
	borderTopWidth: px(0),
	borderRightWidth: px(0),
	borderBottomWidth: px(0),
	borderLeftWidth: px(0),
	[`border${side}Width`]: px(1),
	borderStyle: "solid",
	borderColor: color("border"),
});

/** A picture on a coloured panel. site.css adds the grain and, on posts, the colours. */
export const art = (imageProps, extra) =>
	flex("news-latest_art", [
		el("post-image", "", imageProps, undefined, {
			style: {
				position: "relative",
				width: { value: 84, unit: "%" },
				aspectRatio: "16/10",
				objectFit: "cover",
				boxShadow: { x: 0, y: 24, blur: 60, spread: -24, color: "#00000073" },
			},
		}),
	], {
		...extra,
		style: {
			position: "relative",
			overflow: "hidden",
			alignItems: "center",
			justifyContent: "center",
			minWidth: px(0),
			...extra.style,
		},
		devices: { tablet: { minHeight: px(0), aspectRatio: "16/10" } },
	});

/** Binds a prop to a field of the current post or Loop entry. */
export const fromPost = (key) => ({ source: "post", key });

/**
 * The Client-First section skeleton:
 * section_name > padding-global > container-large > padding-section-* > children
 */
export function section(name, children, options = {}) {
	const { container = "container-large", padding = "padding-section-large", tag = "section" } = options;
	const inner = padding ? [box(padding, children)] : children;
	return el(
		"container",
		`section_${name}`,
		{ tag },
		[box("padding-global", [box(container, inner)])],
		{ editorLabel: `Section: ${name}`, ...options.extra },
	);
}

/**
 * Carbon's 4/12 split of the 16-column grid: title and link in the first four columns, content in
 * the other twelve. One column on tablets and phones.
 */
export const split = (title, aside, children) =>
	grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
		flex("section-header_component", [heading(2, title), ...aside]),
		box("column-span-3", children),
	]);

/** The background of a hero with a picture in print dots (src/scripts/halftone.ts). */
export const YELLOW_FADE = {
	type: "linear",
	angle: 180,
	stops: [["brand-yellow", 0], ["brand-yellow", 40], ["brand-yellow-light", 100]].map(([id, at]) => ({ color: color(id), at })),
};

/** The dots' pause button, wired up by the script. It shows the icon; its label is cut off, for screen readers only. */
export const pauseDots = () =>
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
	});

/** A link as a tile: a small label, and what it opens. */
export const tile = (label, value, href, arrow = ARROW_RIGHT) =>
	el("flexbox", "tile_link", { href }, [
		text(label, "text-style-label text-color-secondary"),
		flex("tile_value", [text(value, "heading-style-03"), icon(arrow)]),
	]);

/** A large figure with its label and caption, on the condensed tile grid. */
export const stat = (label, figure, caption) =>
	flex("rates_content", [
		text(label, "text-style-label text-color-secondary"),
		text(figure, "rates_figure"),
		text(caption, "text-color-secondary"),
	], {
		style: {
			paddingTop: sp("07"), paddingBottom: sp("07"), paddingLeft: sp("06"), paddingRight: sp("06"),
			backgroundColor: color("surface"),
		},
	});

/** Rows of a label and what to know about it. */
export const facts = (rows, track = "6rem", extra = {}) =>
	box("", rows.map(([label, value]) =>
		grid("", { columns: 2, columnTracks: [track, "1fr"] }, [
			text(label, "text-style-label text-color-secondary"),
			typeof value === "string" ? text(value, "text-style-body-01") : value,
		], { style: { ...line("Top"), alignItems: "baseline", gap: sp("05"), paddingTop: sp("04"), paddingBottom: sp("04") } })), extra);

/** Numbers every node (`home-001`), so a rebuild gives the same ids, and wraps the document. */
export function layout(prefix, children, rootExtra = {}) {
	let count = 0;
	const number = (node) => ({
		id: `${prefix}-${String(++count).padStart(3, "0")}`,
		...node,
		...(node.children ? { children: node.children.map(number) } : {}),
	});
	return {
		schemaVersion: LAYOUT_SCHEMA_VERSION,
		root: number(el("container", "", {}, children, rootExtra)),
	};
}
