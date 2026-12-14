/**
 * Homepage: steps to a new connection. Pins the cards and opens one at a time while the page
 * scrolls. Without this script, and in short windows, the cards are a plain list.
 */
const root = document.querySelector<HTMLElement>(".emvb-k-steps-component");
const pinned = root?.firstElementChild;
const nav = pinned?.querySelector("nav");

if (root && pinned && nav) {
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
		const at = Math.floor((-pinnedAt() / travel()) * cards.length);
		const next = isPinned() ? Math.min(Math.max(at, 0), cards.length - 1) : -1;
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
