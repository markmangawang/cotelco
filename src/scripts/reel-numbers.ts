/**
 * Numbers marked `data-reel` (GM's Corner: the earthquake days) roll into place like a slot machine
 * reel when they scroll into view: each digit spins through 0–9 once and stops on its value, one
 * after another. EmVB has no setting for this. site.css draws the reels.
 * Without this script, or with reduced motion, the numbers stay plain text.
 */
const reels = [...document.querySelectorAll<HTMLElement>("main [data-reel]")];
const SPINS = 1;

if (reels.length > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
	let digitIndex = 0;
	for (const reel of reels) {
		const value = reel.textContent?.trim() ?? "";
		if (!/^\d+$/.test(value)) continue;
		const strips = [...value].map((digit) => {
			const stop = SPINS * 10 + Number(digit);
			const faces = Array.from({ length: stop + 1 }, (_, i) => `<span>${i % 10}</span>`).join("");
			return `<span class="reel"><span class="reel-strip" style="--stop:${stop};--order:${digitIndex++}">${faces}</span></span>`;
		});
		// Screen readers read the number once; the spinning faces are hidden from them.
		reel.innerHTML = `<span class="reel-value">${value}</span><span class="reel-row" aria-hidden="true">${strips.join("")}</span>`;
		reel.classList.add("is-reel");
	}

	const observer = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (!entry.isIntersecting) continue;
			entry.target.classList.add("is-rolling");
			observer.unobserve(entry.target);
		}
	}, { threshold: 0.8 });
	for (const reel of reels) if (reel.classList.contains("is-reel")) observer.observe(reel);
}
