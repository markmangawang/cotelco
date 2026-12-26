/**
 * Pins a section and opens one card at a time while the page scrolls: the homepage's steps to a
 * new connection, and the company profile's milestones (`data-timeline`). Without this script, and
 * in short windows, the cards are a plain list.
 */
/** Gives a cut-out the middle of what it shows, for site.css to scale it from. */
const findMiddle = (image: HTMLImageElement) => {
	const [width, height] = [28, 24];
	const canvas = Object.assign(document.createElement("canvas"), { width, height });
	const context = canvas.getContext("2d");
	if (!context || !image.naturalWidth) return;
	context.drawImage(image, 0, 0, width, height);
	let [solid, x, y] = [0, 0, 0];
	context.getImageData(0, 0, width, height).data.forEach((value, i) => {
		if (i % 4 !== 3) return;
		const pixel = (i - 3) / 4;
		solid += value;
		x += value * ((pixel % width) + 0.5);
		y += value * (Math.floor(pixel / width) + 0.5);
	});
	if (!solid) return;
	image.style.setProperty("--x", `${((x / solid / width) * 100).toFixed(1)}%`);
	image.style.setProperty("--y", `${((y / solid / height) * 100).toFixed(1)}%`);
};

for (const root of document.querySelectorAll<HTMLElement>(".emvb-k-steps-component, [data-timeline]")) {
	const pinned = root.firstElementChild as HTMLElement | null;
	const nav = pinned?.querySelector("nav");
	if (!pinned || !nav) continue;

	const links = [...nav.querySelectorAll("a")];
	const cards = [...(nav.nextElementSibling?.children ?? [])] as HTMLElement[];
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
		// How far through each card, 0 to 1: site.css moves the photo's layers with it.
		cards.forEach((card, i) => card.style.setProperty("--step", String(Math.min(Math.max(progress * cards.length - i, 0), 1))));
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

	// The layers lean towards the mouse, -1 to 1 each way.
	pinned.addEventListener("pointermove", (event) => {
		if (event.pointerType !== "mouse") return;
		const box = pinned.getBoundingClientRect();
		root.style.setProperty("--lean-x", String(((event.clientX - box.left) / box.width) * 2 - 1));
		root.style.setProperty("--lean-y", String(((event.clientY - box.top) / box.height) * 2 - 1));
	});
	pinned.addEventListener("pointerleave", () => {
		root.style.removeProperty("--lean-x");
		root.style.removeProperty("--lean-y");
	});

	// The background fills its box: only the cut-outs over it have a middle of their own.
	for (const image of root.querySelectorAll<HTMLImageElement>("[data-step-layers] > :nth-child(n + 2)")) {
		if (image.complete) findMiddle(image);
		else image.addEventListener("load", () => findMiddle(image), { once: true });
	}

	update();
	addEventListener("scroll", update, { passive: true });
	addEventListener("resize", update);
}

export {};
