/**
 * Pins a section and opens one card at a time while the page scrolls: the homepage's steps to a
 * new connection, and the company profile's milestones (`data-timeline`). Without this script, and
 * in short windows, the cards are a plain list.
 */
for (const root of document.querySelectorAll<HTMLElement>(".emvb-k-steps-component, [data-timeline]")) {
	const pinned = root.firstElementChild;
	const nav = pinned?.querySelector("nav");
	if (!pinned || !nav) continue;

	const links = [...nav.querySelectorAll("a")];
	const cards = [...(nav.nextElementSibling?.children ?? [])];
	// Lets CSS draw every line from 0 to 1, whatever its length. Dotted lines keep their dots.
	for (const line of nav.nextElementSibling?.querySelectorAll("path:not([stroke-dasharray])") ?? []) {
		line.setAttribute("pathLength", "1");
	}
	root.classList.add("is-pinned");

	const isPinned = () => getComputedStyle(pinned).position === "sticky";
	/** How far the cards stay pinned, in px. */
	const travel = () => root.offsetHeight - pinned.clientHeight;
	const pinnedAt = () => root.getBoundingClientRect().top - parseFloat(getComputedStyle(pinned).top);

	let open = -1;
	const update = () => {
		const progress = Math.min(Math.max(-pinnedAt() / travel(), 0), 1);
		// The timeline's ruler fills with this.
		root.style.setProperty("--progress", String(progress));
		const next = isPinned() ? Math.min(Math.floor(progress * cards.length), cards.length - 1) : -1;
		if (next === open) return;
		open = next;
		cards.forEach((card, i) => card.classList.toggle("is-open", i === open));
		links.forEach((link, i) => {
			if (i === open) link.setAttribute("aria-current", "step");
			else link.removeAttribute("aria-current");
		});
	};

	links.forEach((link, i) => link.addEventListener("click", (event) => {
		if (!isPinned()) return;
		event.preventDefault();
		scrollTo({ top: scrollY + pinnedAt() + ((i + 0.5) / cards.length) * travel() });
	}));

	update();
	addEventListener("scroll", update, { passive: true });
	addEventListener("resize", update);
}

export {};
