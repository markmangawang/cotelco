/** A Carbon modal: a title, a Close button and a body to fill. Styled by `.map-dialog` in site.css. */
export function makeDialog(id: string, className = "") {
	const dialog = document.createElement("dialog");
	dialog.className = `map-dialog ${className}`.trim();
	dialog.setAttribute("aria-labelledby", `${id}-title`);
	const header = document.createElement("div");
	header.className = "map-dialog_header";
	const title = document.createElement("h2");
	title.id = `${id}-title`;
	const close = document.createElement("button");
	close.type = "button";
	close.className = "map-dialog_close";
	close.setAttribute("aria-label", "Close");
	// Carbon's close icon, 20px.
	close.innerHTML = '<svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M17.4141 16L24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z"/></svg>';
	header.append(title, close);
	const body = document.createElement("div");
	body.className = "map-dialog_body";
	dialog.append(header, body);
	document.body.append(dialog);

	close.addEventListener("click", () => dialog.close());
	// A click on the backdrop lands on the dialog itself.
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});
	return { dialog, title, body };
}
