/**
 * A wide photo cut to a tall box needs more pixels than the box is wide, which `sizes="auto"`
 * (src/utils/small-images.ts) can't know. Runs last, once photo-puzzle.ts has shaped the gallery.
 */
for (const image of document.querySelectorAll<HTMLImageElement>('img[sizes^="auto"]')) {
	const ratio = Number(image.getAttribute("width")) / Number(image.getAttribute("height"));
	const needed = Math.round(image.clientHeight * ratio);
	if (needed > image.clientWidth * 1.1 && getComputedStyle(image).objectFit === "cover") image.sizes = `${needed}px`;
}
