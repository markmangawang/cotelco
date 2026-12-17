/**
 * /photo-gallery, in the About menu. The photos of each album fit together like a puzzle. Photos and titles: design/content/gallery.mjs.
 *
 * EmVB: the page and one Gallery element per album, with each photo's title
 * (Caption), its crop (Object position) and the viewer that opens it large.
 * Code, as EmVB's galleries are only squares or columns: the puzzle (src/utils/puzzle.ts and
 * src/scripts/photo-puzzle.ts), and in site.css the titles on hover and the viewer filling the
 * screen.
 */
import { ALBUMS } from "../content/gallery.mjs";
import { LINKS } from "../links.mjs";
import { box, color, el, flex, grid, heading, layout, px, rem, section, sp, text } from "../lib/nodes.mjs";
import { tile } from "./home.mjs";

const fs = (id) => ({ var: id, from: "fontSize" });
const full = { value: 100, unit: "%" };
const column = (gap, extra = {}) => ({ flexDirection: "column", alignItems: "flex-start", gap: sp(gap), ...extra });
const rise = { entrance: { type: "fade-up", duration: 400, trigger: "view" } };
const intro = (delay = 0) => ({ entrance: { type: "fade-up", duration: 700, delay, trigger: "load" } });
export const GALLERY_PHOTOS = ALBUMS.flatMap(({ photos }) => photos.map(([file]) => file));

const hero = () =>
	section("header", [
		flex("", [
			heading(1, "Photo gallery", "text-style-label", { style: { motion: intro() } }),
			// DRAFT, both lines.
			text("The cooperative, in pictures.", "", {
				style: { fontSize: fs("fluid-display-01"), fontWeight: 300, lineHeight: 1.15, motion: intro(120) },
			}),
			text("Our crews at work, our outreach in the communities, and our member-consumers at their yearly assembly.", "text-style-lead", {
				style: { maxWidth: rem(44), motion: intro(300) },
			}),
		], { style: column("06") }),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("brand-yellow") } } });

const album = (ctx) => ({ slug, name, note, photos }, i) =>
	flex("", [
		flex("", [heading(2, name), text(note, "text-color-secondary")], { style: column("03", { motion: rise }) }),
		box("", [
			el("gallery", "", { layout: "masonry", columns: 3, lightbox: true, label: name }, photos.map(([file, caption, alt, keep]) =>
				el("gallery-image", "", { ...ctx.image(file, alt), caption }, undefined, keep ? { style: { objectPosition: keep } } : {}))),
		], { editorLabel: `Photos: ${name}`, attributes: [{ name: "data-photo-puzzle", value: "" }], style: { width: full } }),
	], {
		htmlId: slug,
		editorLabel: `Album: ${name}`,
		style: column("06", { paddingTop: i ? sp("10") : px(0) }),
	});

const albums = (ctx) => section("albums", ALBUMS.map(album(ctx)), { padding: "padding-section-medium" });

const onSand = { states: { hover: { backgroundColor: color("brand-yellow-light") } } };
const more = () =>
	section("more", [
		grid("layout_grid", { columns: 4, columnsTablet: 1 }, [
			flex("section-header_component", [heading(2, "More about COTELCO")], { style: { motion: rise } }),
			grid("tile_grid column-span-3", { columns: 3, columnsTablet: 1 }, [
				{ ...tile("About us", "Company profile", LINKS.companyProfile), ...onSand },
				{ ...tile("Our song", "COTELCO Hymn", LINKS.hymn), ...onSand },
				{ ...tile("Stories", "News & Events", LINKS.news), ...onSand },
			], { attributes: [{ name: "data-profile-motion", value: "" }], style: { motion: rise } }),
		]),
	], { padding: "padding-section-medium", extra: { style: { backgroundColor: color("surface-muted") } } });

export const photoGallery = (ctx) => ({
	title: "Photo Gallery",
	slug: "photo-gallery",
	layout: layout("gallery", [hero(), albums(ctx), more()]),
});
