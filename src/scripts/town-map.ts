/**
 * Company profile, Franchise area, and Board of directors, Find your district.
 * - Pointing at a town's tile lights up its shape and name on the map, and the other way round.
 *   Tiles carry `data-town="<slug>"`, or several slugs for a district of two towns; EmVB prefixes the map's ids with the element's own, so a shape is found
 *   by the end of its id. site.css draws `.is-active`.
 * - A link to a tile (`#district-ix`, from a director's card) lights it up too.
 * - Each power line gets pathLength="1", so site.css can draw it in.
 * - The link marked `data-map-dialog` opens the detailed system map in a dialog (Carbon's modal)
 *   instead of a new page. Without this script it opens the picture.
 */
const map = document.querySelector("[data-town-map] svg");
// Lets site.css draw each power line from 0 to 1 as it scrolls into view, whatever its length.
for (const line of map?.querySelectorAll('[id$="-power-lines"] path') ?? []) line.setAttribute("pathLength", "1");

let unlink: (() => void) | undefined;
for (const tile of map ? document.querySelectorAll<HTMLElement>("[data-town]") : []) {
	const find = (part: string) =>
		(tile.dataset.town ?? "").split(" ").flatMap((slug) => map?.querySelector(`[id$="-${part}-${slug}"]`) ?? []);
	const shapes = find("town");
	const parts = [tile, ...shapes, ...find("label")];
	const light = (on: boolean) => () => {
		// A district lit by a link goes dark once anything is pointed at.
		unlink?.();
		unlink = undefined;
		for (const item of parts) item.classList.toggle("is-active", on);
	};
	for (const target of [tile, ...shapes]) {
		target.addEventListener("pointerenter", light(true));
		target.addEventListener("pointerleave", light(false));
	}
	const showLinked = () => {
		if (!tile.id || location.hash !== `#${tile.id}`) return;
		light(true)();
		unlink = () => parts.forEach((item) => item.classList.remove("is-active"));
	};
	addEventListener("hashchange", showLinked);
	showLinked();
}

const opener = document.querySelector<HTMLAnchorElement>("a[data-map-dialog]");

if (opener) {
	const dialog = document.createElement("dialog");
	dialog.className = "map-dialog";
	dialog.setAttribute("aria-labelledby", "map-dialog-title");
	const header = document.createElement("div");
	header.className = "map-dialog_header";
	const title = document.createElement("h2");
	title.id = "map-dialog-title";
	title.textContent = "System map";
	const close = document.createElement("button");
	close.type = "button";
	close.className = "map-dialog_close";
	close.setAttribute("aria-label", "Close");
	// Carbon's close icon, 20px.
	close.innerHTML = '<svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M17.4141 16L24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z"/></svg>';
	header.append(title, close);
	const body = document.createElement("div");
	body.className = "map-dialog_body";
	const image = document.createElement("img");
	image.alt = "COTELCO’s system map: the twelve towns of its franchise area, each in its own colour, with the power lines in red and the barangays named";
	body.append(image);
	dialog.append(header, body);
	document.body.append(dialog);

	close.addEventListener("click", () => dialog.close());
	// A click on the backdrop lands on the dialog itself.
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});
	opener.addEventListener("click", (event) => {
		event.preventDefault();
		// The large picture loads on the first open only.
		if (!image.src) image.src = opener.href;
		dialog.showModal();
	});
}

export {};
