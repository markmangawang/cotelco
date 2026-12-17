/**
 * Photo gallery (/photo-gallery). EmVB's Gallery holds the photos, their titles and the full-screen
 * viewer; this gives each photo its shape in the puzzle (site.css draws it) and fades a photo in
 * once it has loaded. The browser fetches a photo only when it is about to scroll into view.
 * Without this script the albums are EmVB's own masonry columns.
 */
import { puzzle } from "../utils/puzzle";

for (const album of document.querySelectorAll<HTMLElement>("main [data-photo-puzzle] > .emvb-gallery")) {
	const photos = [...album.children] as HTMLElement[];
	const shapes = puzzle(photos.length);
	photos.forEach((photo, i) => {
		photo.dataset.shape = shapes[i];
		const image = photo.querySelector("img");
		if (!image || image.complete) return;
		photo.classList.add("is-loading");
		const show = () => photo.classList.remove("is-loading");
		image.addEventListener("load", show, { once: true });
		image.addEventListener("error", show, { once: true });
	});
	album.classList.add("is-puzzle");
}

// A click beside the open photo closes the viewer, as Escape and its Close button do.
if (document.querySelector("[data-photo-puzzle]")) {
	document.addEventListener("click", ({ target }) => {
		if (target instanceof HTMLElement && target.matches(".emvb-lightbox, .emvb-lightbox-figure")) {
			target.closest("dialog")?.close();
		}
	});
}
