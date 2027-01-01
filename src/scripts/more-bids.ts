/**
 * /bids: shows the first bids (`data-more-bids`, 15) and as many again each time the end of the list
 * comes into view. All of them are in the page: without JavaScript they simply all show.
 */
const box = document.querySelector<HTMLElement>("main [data-more-bids]");
const rows = [...(box?.querySelectorAll<HTMLElement>(".emvb-loop-item") ?? [])];
const batch = Number(box?.dataset.moreBids) || 15;

if (box && rows.length > batch) {
	let shown = batch;
	for (const row of rows.slice(shown)) row.hidden = true;
	const end = document.createElement("p");
	end.className = "bids-end";
	end.setAttribute("role", "status");
	const count = () => { end.textContent = `${Math.min(shown, rows.length)} of ${rows.length} bids`; };
	count();
	box.append(end);

	const seen = new IntersectionObserver(([entry]) => {
		if (!entry.isIntersecting) return;
		rows.slice(shown, shown + batch).forEach((row, order) => {
			row.hidden = false;
			row.style.animationDelay = `${order * 60}ms`;
			row.classList.add("is-added");
		});
		shown += batch;
		count();
		// Watched afresh, in case the new rows still leave the end in view.
		seen.disconnect();
		if (shown < rows.length) seen.observe(end);
	});
	seen.observe(end);
}

export {};
