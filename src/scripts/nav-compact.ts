/**
 * Compact header: adds `is-nav-compact` to <html> when scrolling down and removes it when scrolling
 * up. The compact sizes are in public/styles/site.css, the full ones in EmVB's Header part.
 */
const root = document.documentElement;
const nav = document.querySelector<HTMLElement>(".emvb-k-nav-component");

if (nav) {
	let fullHeight = 0;
	let lastY = scrollY;

	// The header keeps its full height in the page flow while the bar inside it shrinks. Otherwise
	// the page would move under the reader and read as another scroll.
	// Only a settled, full-size bar has the height to keep: phones and desktops have different ones.
	const measure = () => {
		if (root.classList.contains("is-nav-compact")) return;
		if (nav.getAnimations({ subtree: true }).length) return;
		fullHeight = nav.offsetHeight;
		root.style.setProperty("--nav-full-height", `${fullHeight}px`);
	};

	const update = () => {
		// Safari bounces past both ends of the page, which isn't a change of direction.
		const y = Math.min(Math.max(scrollY, 0), root.scrollHeight - innerHeight);
		if (y <= fullHeight) root.classList.remove("is-nav-compact");
		else if (Math.abs(y - lastY) < 5) return;
		else root.classList.toggle("is-nav-compact", y > lastY);
		lastY = y;
		measure();
	};

	measure();
	addEventListener("resize", measure);
	nav.addEventListener("transitionend", measure);
	addEventListener("scroll", update, { passive: true });
}
