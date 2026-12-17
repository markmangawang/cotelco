/**
 * Company profile, Franchise area, and Board of directors, Find your district.
 * - Pointing at a town's tile lights up its shape and name on the map, and the other way round.
 *   Tiles carry `data-town="<slug>"`, or several slugs for a district of two towns; EmVB prefixes the map's ids with the element's own, so a shape is found
 *   by the end of its id. site.css draws `.is-active`.
 * - Each power line gets pathLength="1", so site.css can draw it in.
 * - The link marked `data-map-dialog` opens the detailed system map in a dialog (Carbon's modal)
 *   instead of a new page. Without this script it opens the picture.
 */
import { makeDialog } from "./dialog";

const map = document.querySelector("[data-town-map] svg");
// Lets site.css draw each power line from 0 to 1 as it scrolls into view, whatever its length.
for (const line of map?.querySelectorAll('[id$="-power-lines"] path') ?? []) line.setAttribute("pathLength", "1");

for (const tile of map ? document.querySelectorAll<HTMLElement>("[data-town]") : []) {
	const find = (part: string) =>
		(tile.dataset.town ?? "").split(" ").flatMap((slug) => map?.querySelector(`[id$="-${part}-${slug}"]`) ?? []);
	const shapes = find("town");
	const parts = [tile, ...shapes, ...find("label")];
	const light = (on: boolean) => () => {
		for (const item of parts) item.classList.toggle("is-active", on);
	};
	for (const target of [tile, ...shapes]) {
		target.addEventListener("pointerenter", light(true));
		target.addEventListener("pointerleave", light(false));
	}
}

const opener = document.querySelector<HTMLAnchorElement>("a[data-map-dialog]");

if (opener) {
	const { dialog, title, body } = makeDialog("map-dialog");
	title.textContent = "System map";
	const image = document.createElement("img");
	image.alt = "COTELCO’s system map: the twelve towns of its franchise area, each in its own colour, with the power lines in red and the barangays named";
	body.append(image);

	opener.addEventListener("click", (event) => {
		event.preventDefault();
		// The large picture loads on the first open only.
		if (!image.src) image.src = opener.href;
		dialog.showModal();
	});
}
