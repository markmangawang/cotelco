/** The widths /img serves: src/pages/img/[width]/[file].ts. */
export const WIDTHS = [160, 320, 480, 640, 960, 1280, 1600];

const BACKGROUND = /url\("\/_emdash\/api\/media\/file\/([\w.-]+\.(?:webp|png|jpe?g))"\);background-size:auto,cover/g;

/** Gives each library picture smaller copies, so a phone doesn't download the desktop one. */
export const withSmallerImages = (html: string): string =>
	// The first picture of the page's own content comes before the ones under it.
	html.replace(/(<main[\s\S]*?<img)\b([^>]*>)/, (part, start, rest) => (/fetchpriority/.test(rest) ? part : `${start} fetchpriority="high"${rest}`)).replace(/<img\b[^>]*>/g, (tag) => {
		const file = /\ssrc="\/_emdash\/api\/media\/file\/([\w.-]+\.(?:webp|png|jpe?g))"/.exec(tag)?.[1];
		const width = Number(/\swidth="(\d+)"/.exec(tag)?.[1]);
		if (!file || !width || /\ssrcset=/.test(tag)) return tag;
		const last = WIDTHS.findIndex((w) => w >= width);
		const widths = last < 0 ? WIDTHS : WIDTHS.slice(0, last + 1);
		// "auto" is the width the picture is shown at; Safari takes what follows it. It is only for lazy pictures
		// with a height: without one the browser makes them 1500px tall.
		const sizes = !/\sloading="lazy"/.test(tag)
			? `${width}px`
			: /\sheight="\d/.test(tag)
				? `auto, (max-width: ${width}px) 100vw, ${width}px`
				: "(max-width: 767px) 100vw, 66vw";
		const srcset = widths.map((w) => `/img/${w}/${file} ${w}w`).join(", ");
		return tag.replace("<img", `<img srcset="${srcset}" sizes="${sizes}"`);
	})
		// A section's background photo, which fills its box at any size.
		.replace(BACKGROUND, 'url("/img/1600/$1");background-size:auto,cover');

/**
 * A video with a still (`data-poster` on the box around it) downloads when someone plays it. EmVB's
 * Video element always fetches its start and has no setting for a still.
 */
export const videoOnDemand = (html: string): string =>
	html.replace(/data-poster="([^"]+)"[^>]*>\s*(?:<h1[\s\S]*?<\/h1>\s*)?<video\b[^>]*?preload="metadata"/g, (part, still) =>
		part.replace('preload="metadata"', `preload="none" poster="${still.replace("/_emdash/api/media/file/", "/img/1280/")}"`),
	);
