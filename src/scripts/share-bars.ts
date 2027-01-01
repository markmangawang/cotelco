/**
 * Bars marked `data-share-bar` (Power rates: where ₱100 goes) fill once when they scroll into view,
 * top to bottom. They play in full instead of following the scroll, so a bar never rests at a wrong
 * share. site.css has the motion. Without this script, or with reduced motion, they are simply full.
 */
const bars = document.querySelectorAll<HTMLElement>("main [data-share-bar]");

if (bars.length > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
	const observer = new IntersectionObserver((entries) => {
		entries.filter((entry) => entry.isIntersecting).forEach(({ target }, order) => {
			(target as HTMLElement).style.transitionDelay = `${order * 90}ms`;
			target.classList.remove("is-empty");
			observer.unobserve(target);
		});
	}, { threshold: 0.8 });
	for (const bar of bars) {
		bar.classList.add("is-empty");
		observer.observe(bar);
	}
}
