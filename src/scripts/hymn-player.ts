/**
 * COTELCO Hymn (/cotelco-hymn). EmVB's Video element has only the browser's own controls, so this
 * replaces them with the ones the page asks for: a play button in the centre, volume, lyrics,
 * share and full screen. The player box is `[data-hymn-player]`; `data-poster` is the still
 * before playing.
 * Lyrics mode covers the video with the lyrics; each line (`data-time`, in seconds) lights up as it
 * is sung and scrolls to the middle. A click on a line jumps there. site.css draws all of it.
 * Without this script the browser's controls stay and the lyrics show under the video.
 */
import { activeLine } from "../utils/lyrics";

// Carbon icons, 32px grid.
const PATHS = {
	play: '<path d="M7,28a1,1,0,0,1-1-1V5a1,1,0,0,1,1.4819-.8763l20,11a1,1,0,0,1,0,1.7525l-20,11A1.0005,1.0005,0,0,1,7,28Z"/>',
	pause: '<path d="M12,6H10A2,2,0,0,0,8,8V24a2,2,0,0,0,2,2h2a2,2,0,0,0,2-2V8a2,2,0,0,0-2-2Z"/><path d="M22,6H20a2,2,0,0,0-2,2V24a2,2,0,0,0,2,2h2a2,2,0,0,0,2-2V8a2,2,0,0,0-2-2Z"/>',
	volume: '<path d="M27.16,8.08,25.63,9.37a10,10,0,0,1-.29,13.23L26.81,24a12,12,0,0,0,.35-15.88Z"/><path d="M21.58,12a6,6,0,0,1-.18,7.94l1.47,1.36a8,8,0,0,0,.23-10.59Z"/><path d="M18,30a1,1,0,0,1-.71-.3L9.67,22H3a1,1,0,0,1-1-1H2V11a1,1,0,0,1,1-1H9.67l7.62-7.7a1,1,0,0,1,1.41,0A1,1,0,0,1,19,3V29A1,1,0,0,1,18,30ZM4,20h6.08a1,1,0,0,1,.71.3L17,26.57V5.43L10.79,11.7a1,1,0,0,1-.71.3H4Z"/>',
	mute: '<polygon points="31 12.41 29.59 11 26 14.59 22.41 11 21 12.41 24.59 16 21 19.59 22.41 21 26 17.41 29.59 21 31 19.59 27.41 16 31 12.41"/><path d="M18,30a1,1,0,0,1-.71-.3L9.67,22H3a1,1,0,0,1-1-1H2V11a1,1,0,0,1,1-1H9.67l7.62-7.7a1,1,0,0,1,1.41,0A1,1,0,0,1,19,3V29A1,1,0,0,1,18,30ZM4,20h6a1.17,1.17,0,0,1,.79.3L17,26.57V5.43L10.79,11.7A1.17,1.17,0,0,1,10,12H4Z"/>',
	lyrics: '<path d="M23,14v3A7,7,0,0,1,9,17V14H7v3a9,9,0,0,0,8,8.94V28H11v2H21V28H17V25.94A9,9,0,0,0,25,17V14Z"/><path d="M16,22a5,5,0,0,0,5-5V7A5,5,0,0,0,11,7V17A5,5,0,0,0,16,22ZM13,7a3,3,0,0,1,6,0V17a3,3,0,0,1-6,0Z"/>',
	share: '<path d="M23,20a5,5,0,0,0-3.89,1.89L11.8,17.32a4.46,4.46,0,0,0,0-2.64l7.31-4.57A5,5,0,1,0,18,7a4.79,4.79,0,0,0,.2,1.32l-7.31,4.57a5,5,0,1,0,0,6.22l7.31,4.57A4.79,4.79,0,0,0,18,25a5,5,0,1,0,5-5ZM23,4a3,3,0,1,1-3,3A3,3,0,0,1,23,4ZM7,19a3,3,0,1,1,3-3A3,3,0,0,1,7,19Zm16,9a3,3,0,1,1,3-3A3,3,0,0,1,23,28Z"/>',
	maximize: '<polygon points="20 2 20 4 26.586 4 18 12.582 19.414 14 28 5.414 28 12 30 12 30 2 20 2"/><polygon points="14 19.416 12.592 18 4 26.586 4 20 2 20 2 30 12 30 12 28 5.414 28 14 19.416"/>',
	minimize: '<polygon points="4 18 4 20 10.586 20 2 28.582 3.414 30 12 21.414 12 28 14 28 14 18 4 18"/><polygon points="30 3.416 28.592 2 20 10.586 20 4 18 4 18 14 28 14 28 12 21.414 12 30 3.416"/>',
};
type Icon = keyof typeof PATHS;
const svg = (name: Icon) =>
	`<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`;
const ICON_BUTTON = (act: string, label: string, name: Icon, extra = "") =>
	`<button type="button" class="hymn-button" data-act="${act}" aria-label="${label}" ${extra}>${svg(name)}</button>`;

function setUp(root: HTMLElement, video: HTMLVideoElement) {
	const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
	const lyrics = root.querySelector<HTMLElement>("[data-hymn-lyrics]");
	const lines = [...root.querySelectorAll<HTMLElement>("[data-time]")];
	const times = lines.map((line) => Number(line.dataset.time) || 0);

	video.controls = false;
	video.playsInline = true;
	// The title would show as a tooltip over the video; the page asks for none.
	video.setAttribute("aria-label", video.title || "COTELCO Hymn");
	video.removeAttribute("title");
	if (root.dataset.poster) video.poster = root.dataset.poster;

	root.insertAdjacentHTML(
		"beforeend",
		`<button type="button" class="hymn-play" data-act="play" aria-label="Play">${svg("play")}</button>
		<div class="hymn-bar">
			<div class="hymn-volume">
				${ICON_BUTTON("mute", "Mute", "volume")}
				<input type="range" min="0" max="1" step="0.05" value="1" aria-label="Volume">
			</div>
			<div class="hymn-actions">
				${lyrics ? ICON_BUTTON("lyrics", "Lyrics", "lyrics", 'aria-pressed="false"') : ""}
				${ICON_BUTTON("share", "Share", "share")}
				${ICON_BUTTON("fullscreen", "Full screen", "maximize")}
			</div>
		</div>
		<p class="hymn-status" role="status"></p>`,
	);
	root.classList.add("is-ready");

	const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
	const play = $<HTMLButtonElement>(".hymn-play");
	const mute = $<HTMLButtonElement>('[data-act="mute"]');
	const volume = $<HTMLInputElement>(".hymn-volume input");
	const lyricsButton = root.querySelector<HTMLButtonElement>('[data-act="lyrics"]');
	const fullscreen = $<HTMLButtonElement>('[data-act="fullscreen"]');
	const status = $<HTMLElement>(".hymn-status");

	// ---------- Play, volume ----------

	const toggle = () => (video.paused || video.ended ? video.play().catch(() => {}) : video.pause());
	const showPlaying = () => {
		const playing = !video.paused && !video.ended;
		root.classList.toggle("is-playing", playing);
		play.setAttribute("aria-label", playing ? "Pause" : "Play");
		play.innerHTML = svg(playing ? "pause" : "play");
		wake();
	};
	video.addEventListener("play", showPlaying);
	video.addEventListener("pause", showPlaying);
	video.addEventListener("ended", showPlaying);
	video.addEventListener("click", toggle);

	const showVolume = () => {
		const silent = video.muted || video.volume === 0;
		mute.setAttribute("aria-label", silent ? "Unmute" : "Mute");
		mute.innerHTML = svg(silent ? "mute" : "volume");
		volume.value = String(silent ? 0 : video.volume);
	};
	video.addEventListener("volumechange", showVolume);
	volume.addEventListener("input", () => {
		video.volume = Number(volume.value);
		video.muted = video.volume === 0;
	});

	// ---------- Lyrics ----------

	let current = -2;
	let frame = 0;
	const centre = (instant = false) => {
		if (!lyrics) return;
		const line = lines[current];
		lyrics.scrollTo({
			top: line ? line.offsetTop - lyrics.clientHeight / 2 + line.offsetHeight / 2 : 0,
			behavior: instant || reducedMotion.matches ? "auto" : "smooth",
		});
	};
	const follow = () => {
		const next = activeLine(times, video.currentTime);
		if (next !== current) {
			current = next;
			lines.forEach((line, i) => {
				line.classList.toggle("is-active", i === current);
				line.classList.toggle("is-past", i < current);
			});
			if (root.classList.contains("is-lyrics")) centre();
		}
	};
	// Every frame while playing, so a line lights up on its beat, not up to 250ms late.
	const loop = () => {
		follow();
		frame = video.paused ? 0 : requestAnimationFrame(loop);
	};
	video.addEventListener("play", () => {
		cancelAnimationFrame(frame);
		loop();
	});
	video.addEventListener("seeked", follow);
	lyrics?.addEventListener("click", (event) => {
		const line = (event.target as HTMLElement).closest<HTMLElement>("[data-time]");
		if (!line) return;
		video.currentTime = Number(line.dataset.time) || 0;
		if (video.paused) video.play().catch(() => {});
	});
	const showLyrics = (on: boolean) => {
		root.classList.toggle("is-lyrics", on);
		lyricsButton?.setAttribute("aria-pressed", String(on));
		if (on) centre(true);
	};

	// ---------- Share, full screen ----------

	let statusTimer = 0;
	const say = (message: string) => {
		status.textContent = message;
		clearTimeout(statusTimer);
		statusTimer = window.setTimeout(() => (status.textContent = ""), 2400);
	};
	const share = async () => {
		const url = location.origin + location.pathname;
		if (navigator.share) return navigator.share({ title: document.title, url }).catch(() => {});
		try {
			await navigator.clipboard.writeText(url);
			say("Link copied");
		} catch {
			say(url);
		}
	};

	type WebkitVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
	const canFullscreen = document.fullscreenEnabled || Boolean((video as WebkitVideo).webkitEnterFullscreen);
	fullscreen.hidden = !canFullscreen;
	const toggleFullscreen = () => {
		if (document.fullscreenElement) return document.exitFullscreen();
		// iPhones can only show the video itself full screen, with their own controls.
		if (!document.fullscreenEnabled) return (video as WebkitVideo).webkitEnterFullscreen?.();
		return root.requestFullscreen();
	};
	document.addEventListener("fullscreenchange", () => {
		const on = document.fullscreenElement === root;
		fullscreen.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
		fullscreen.innerHTML = svg(on ? "minimize" : "maximize");
		if (root.classList.contains("is-lyrics")) requestAnimationFrame(() => centre(true));
	});

	// ---------- Buttons, keys, hiding the controls ----------

	root.addEventListener("click", (event) => {
		const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button");
		if (!button || !root.contains(button)) return;
		const act = button.dataset.act;
		if (act === "play") toggle();
		else if (act === "mute") {
			const silent = video.muted || video.volume === 0;
			video.muted = !silent;
			if (silent && video.volume === 0) video.volume = 1;
		}
		else if (act === "lyrics") showLyrics(!root.classList.contains("is-lyrics"));
		else if (act === "share") share();
		else if (act === "fullscreen") toggleFullscreen();
	});

	// While playing, the controls and the pointer hide after a still moment, as in any video player.
	let idleTimer = 0;
	function wake() {
		root.classList.remove("is-idle");
		clearTimeout(idleTimer);
		idleTimer = window.setTimeout(() => {
			if (!video.paused && !root.querySelector(":focus-visible")) root.classList.add("is-idle");
		}, 2500);
	}
	for (const type of ["pointermove", "pointerdown", "keydown", "focusin"]) root.addEventListener(type, wake);

	showVolume();
	follow();
}

const root = document.querySelector<HTMLElement>("[data-hymn-player]");
const video = root?.querySelector("video");
if (root && video) setUp(root, video);
