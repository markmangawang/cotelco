/** The widths /img serves: src/pages/img/[width]/[file].ts. */
export const WIDTHS = [160, 320, 480, 640, 960, 1280, 1600];

/** Gives each library picture smaller WebP copies, so a phone doesn't download the desktop one. */
export const withSmallerImages = (html: string): string =>
	// The first picture of the page's own content comes before the ones under it.
	html.replace(/(<main[\s\S]*?<img)(?![^>]*fetchpriority)/, '$1 fetchpriority="high"').replace(/<img\b[^>]*>/g, (tag) => {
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
	});
