/**
 * Community programs. Member councils: one photo panel open at a time. COTELCO ng Barangay: light
 * spreads over the 348 houses from the one pressed. Pamaskong Handog: patterns of light on the parol.
 * Without this script every story, house and lamp shows. With reduced motion the lights stay on.
 */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs once, when most of the element is in view. */
const onView = (element: Element, run: () => void) => {
	const observer = new IntersectionObserver(([entry]) => {
		if (!entry.isIntersecting) return;
		observer.disconnect();
		run();
	}, { threshold: 0.5 });
	observer.observe(element);
};

const stories = document.querySelector<HTMLElement>("main [data-stories]");
if (stories) {
	const panels = [...stories.querySelectorAll<HTMLElement>("[data-story]")].map((panel) => {
		const title = panel.querySelector("h3")!;
		const button = document.createElement("button");
		button.type = "button";
		button.append(...title.childNodes);
		title.append(button);
		return { panel, button };
	});
	const open = (chosen: HTMLElement) => {
		for (const { panel, button } of panels) {
			panel.classList.toggle("is-open", panel === chosen);
			button.setAttribute("aria-expanded", String(panel === chosen));
		}
	};
	const wide = matchMedia("(min-width: 1025px)");
	for (const { panel, button } of panels) {
		button.addEventListener("click", () => open(panel));
		// Stacked panels change height, so there pointing alone would move them away from the pointer.
		panel.addEventListener("pointerenter", (event) => {
			if (event.pointerType === "mouse" && wide.matches) open(panel);
		});
	}
	if (panels.length > 0) open(panels[0].panel);
	stories.classList.add("is-ready");
}

const village = document.querySelector<HTMLElement>("main [data-houses]");
const field = village?.querySelector<HTMLElement>("[data-houses-field]");
const counter = village?.querySelector<HTMLElement>("[data-houses-count]");
if (village && field && counter && !still) {
	const houses = [...field.querySelectorAll<SVGUseElement>("use")].map((house) => ({
		house, x: house.x.baseVal.value, y: house.y.baseVal.value,
	}));
	const goal = counter.textContent;
	let frame = 0;

	const spread = (from: { x: number; y: number }) => {
		cancelAnimationFrame(frame);
		village.classList.remove("is-on");
		const delays = houses.map(({ house, x, y }) => {
			const delay = Math.hypot(x - from.x, y - from.y) * 4.5;
			house.style.transitionDelay = `${delay}ms`;
			return delay;
		});
		// Reads the layout, so that the houses are dark before they light up again.
		void village.offsetWidth;
		village.classList.add("is-on");
		const start = performance.now();
		const count = (now: number) => {
			const lit = delays.filter((delay) => delay <= now - start).length;
			counter.textContent = lit === delays.length ? goal : String(lit);
			if (lit < delays.length) frame = requestAnimationFrame(count);
		};
		frame = requestAnimationFrame(count);
	};
	field.addEventListener("click", (event) => {
		const { left, top, width } = field.querySelector("svg")!.getBoundingClientRect();
		const scale = 580 / width;
		spread({ x: (event.clientX - left) * scale - 7, y: (event.clientY - top) * scale - 7 });
	});
	village.querySelector("[data-houses-again]")?.addEventListener("click", () => spread(houses[0]));
	village.classList.add("is-ready");
	onView(field, () => spread(houses[0]));
}

const parol = document.querySelector<HTMLElement>("main [data-parol]");
const next = document.querySelector<HTMLElement>("main [data-parol-next]");
if (parol && next && !still) {
	const lamps = [...parol.querySelectorAll<SVGPathElement>('[id*="lamp-"]')].map((lamp, i) => {
		const [ring, angle] = lamp.id.split("-").slice(-2).map(Number);
		return { lamp, ring, angle, i };
	});
	/** Ring 5 is the second half of the star's points (ring 2). Seconds each lamp waits: from the middle out, around, and every other one. */
	const patterns: ((lamp: { ring: number; angle: number; i: number }) => number)[] = [
		({ ring }) => (ring === 5 ? 2 : ring) * 0.25,
		({ angle }) => (angle / 360) * 1.4,
		({ i }) => (i % 2) * 0.7,
	];
	let turn = 0;
	const play = () => {
		parol.classList.remove("is-playing");
		const wait = patterns[turn++ % patterns.length];
		for (const each of lamps) each.lamp.style.setProperty("--delay", `${wait(each).toFixed(2)}s`);
		void parol.offsetWidth;
		parol.classList.add("is-playing");
	};
	parol.addEventListener("animationend", () => {
		if (!parol.getAnimations({ subtree: true }).some(({ playState }) => playState === "running")) parol.classList.remove("is-playing");
	});
	for (const element of [parol, next]) {
		element.addEventListener("click", play);
		element.classList.add("is-ready");
	}
	onView(parol, play);
}
