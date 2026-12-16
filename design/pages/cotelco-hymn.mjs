/**
 * /cotelco-hymn: the hymn's video across the full width, between the header and the footer.
 *
 * EmVB part: the section, the Video element (720p) and the lyrics, one text per line with its time
 * in a `data-time` attribute. Code part (src/scripts/hymn-player.ts and site.css), because EmVB's
 * Video element only has the browser's own controls: the play button, volume, lyrics,
 * share and full screen, and the lyrics that light up as they are sung. The video is a file in the
 * media library, not a YouTube embed, so no YouTube logo or title shows.
 * Without JavaScript the browser's controls stay and the lyrics show under the video.
 */
import { HYMN } from "../content/hymn.mjs";
import { box, color, el, heading, layout, sp, text } from "../lib/nodes.mjs";

const attr = (name, value = "") => ({ name, value });

const lyrics = () =>
	HYMN.flatMap((line, i) => {
		if (!line) return [];
		const [time, words] = line;
		const verseEnd = i < HYMN.length - 1 && HYMN[i + 1] === null;
		return [
			text(words, "", {
				attributes: [attr("data-time", String(time)), ...(verseEnd ? [attr("data-verse-end")] : [])],
				style: { fontSize: { var: "fluid-heading-04", from: "fontSize" }, fontWeight: 600, lineHeight: 1.25 },
			}),
		];
	});

export const cotelcoHymn = (ctx) => ({
	title: "COTELCO Hymn",
	slug: "cotelco-hymn",
	layout: layout("hymn", [
		el("container", "", { tag: "section" }, [
			box("", [
				// Hidden on screen by site.css: the page asks for the video alone.
				heading(1, "COTELCO Hymn"),
				el("video", "", { url: ctx.url("cotelco-hymn-720.mp4"), title: "COTELCO Hymn", mediaId: ctx.id("cotelco-hymn-720.mp4") }, undefined, {
					style: {
						width: { value: 100, unit: "%" },
						aspectRatio: "16/9",
						maxHeight: { value: 88, unit: "vh" },
						objectFit: "contain",
					},
				}),
				box("", lyrics(), {
					editorLabel: "Lyrics (time of each line: its data-time attribute, in seconds)",
					attributes: [attr("data-hymn-lyrics")],
					style: {
						backgroundColor: color("brand-yellow"),
						color: color("text-primary"),
						paddingTop: sp("10"),
						paddingBottom: sp("10"),
						paddingLeft: sp("07"),
						paddingRight: sp("07"),
					},
				}),
			], {
				editorLabel: "Hymn player",
				attributes: [
					attr("data-hymn-player"),
					attr("data-poster", ctx.url("cotelco-hymn-poster.jpg")),
				],
				style: { position: "relative", backgroundColor: color("surface-inverse") },
			}),
		], { editorLabel: "Section: hymn" }),
	]),
});
