/**
 * Pause button for the hero's background video: moving content that starts by itself and lasts
 * more than five seconds needs one (WCAG 2.2.2). EmVB doesn't render one.
 */
const button = document.querySelector<HTMLButtonElement>("[data-video-toggle]");
const video = document.querySelector<HTMLVideoElement>(".emvb-bg-video");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (button && video) {
	// EmVB hides the video for reduced motion, so there is nothing to pause.
	const sync = () => {
		button.hidden = reducedMotion.matches;
		button.textContent = video.paused ? "Play video" : "Pause video";
	};
	button.addEventListener("click", () => (video.paused ? video.play() : video.pause()));
	video.addEventListener("play", sync);
	video.addEventListener("pause", sync);
	reducedMotion.addEventListener("change", sync);
	sync();
}
